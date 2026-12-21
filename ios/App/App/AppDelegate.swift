import UIKit
import Capacitor
import WebKit

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        return true
    }

    func application(_ application: UIApplication,
                     configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let config = UISceneConfiguration(name: "Default Configuration",
                                          sessionRole: connectingSceneSession.role)
        config.delegateClass = SceneDelegate.self
        return config
    }
}

/// The app's one screen: the web view, plus the printing plugin and the swipe-back gesture people expect on iPhone.
class MainViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(PrinterPlugin())
        webView?.allowsBackForwardNavigationGestures = true
    }
}

/// Opens the iPhone print screen for the page on show; window.print() does nothing in an app's web view.
@objc(PrinterPlugin)
class PrinterPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "PrinterPlugin"
    let jsName = "Printer"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "print", returnType: CAPPluginReturnPromise)]

    @objc func print(_ call: CAPPluginCall) {
        let name = call.getString("name") ?? "Across the Aisle"
        DispatchQueue.main.async { [weak self] in
            guard let webView = self?.bridge?.webView else {
                call.reject("Nothing to print")
                return
            }
            let info = UIPrintInfo(dictionary: nil)
            info.jobName = name
            info.outputType = .general
            let printer = UIPrintInteractionController.shared
            printer.printInfo = info
            printer.printFormatter = webView.viewPrintFormatter()
            if UIDevice.current.userInterfaceIdiom == .pad {
                let middle = CGRect(x: webView.bounds.midX, y: webView.bounds.midY, width: 1, height: 1)
                printer.present(from: middle, in: webView, animated: true, completionHandler: nil)
            } else {
                printer.present(animated: true, completionHandler: nil)
            }
            call.resolve()
        }
    }
}
