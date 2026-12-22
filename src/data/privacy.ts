/** Single source for the in-app policy and the web page the store listing links to. */
export const POLICY = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated 22 December 2026",
    sections: [
      ["In short", ["The Across the Aisle app and website (acrosstheaisle.app) have no accounts, no ads and no tracking or analytics. Your quiz answers are not collected."]],
      ["What stays on your device", ["Your quiz answers and results, favorite leaders and language choice are stored only on your device. The developer cannot see them. You can delete a result in More > Saved. Uninstalling the app, or clearing its storage in your phone's settings, removes everything the app saved. On the website, clearing your browser's data for this site does the same.", "If you share a result, it goes only to the app or person you choose."]],
      ["Result links on the website", ["On the website, your type and encoded (not encrypted) answers are part of the results page address, so the page can be bookmarked and shared. Anyone you send that link to can see those results. If a results link is opened or reloaded, its address is also sent to GitHub, which hosts the site."]],
      ["What is sent if you use the feedback form", ["The feedback form is optional. If you send it, your message, the topic, and your name and role if you choose to add them are sent over an encrypted connection to a database hosted by Google Firebase (Cloud Firestore), which stores it for the developer. It is used only to read and act on your feedback, and is not sold or shared for advertising. Like any internet service, the host also receives your IP address when the message arrives.", "Please leave out sensitive information. Feedback is not linked to an account, so to have a message deleted, send another one saying roughly when you sent it and what it said."]],
      ["Content updates", ["The website is hosted on GitHub Pages. When you open the app, it asks the website whether newer content is available and downloads it. GitHub receives your IP address when this happens, as with any web page, and handles it under its own privacy statement. No quiz answers or identifiers are sent."]],
      ["Permissions", ["Vibration: small taps when you press certain buttons.", "Internet: to fetch updated content, send feedback and open the references you tap."]],
      ["Links to other sites", ["Leader profiles link to outside references such as Wikipedia. Those sites have their own privacy policies."]],
      ["Children", ["The app does not ask for a child's personal information. Children should ask a parent, guardian or teacher before using the feedback form."]],
      ["Changes and contact", ["If this policy changes, the date above changes too. Questions can be sent through the app's feedback form or to the developer's contact address on the app's store page."]],
    ],
  },
  ko: {
    title: "개인정보 처리방침",
    updated: "최종 수정일 2026년 12월 22일",
    sections: [
      ["요약", ["Across the Aisle 앱과 웹사이트(acrosstheaisle.app)에는 계정, 광고, 추적이나 분석 도구가 없습니다. 검사 답변을 수집하지 않습니다."]],
      ["기기에만 저장되는 정보", ["검사 답변과 결과, 즐겨찾는 지도자와 언어 설정은 기기에만 저장되며 개발자는 볼 수 없습니다. 결과는 더보기 > 저장한 항목에서 지울 수 있습니다. 앱을 삭제하거나 휴대폰 설정에서 앱 저장공간을 지우면 앱이 저장한 정보가 모두 삭제됩니다. 웹사이트에서는 브라우저에서 이 사이트의 데이터를 지우면 됩니다.", "결과를 공유하면 직접 선택한 앱이나 사람에게만 전달됩니다."]],
      ["웹사이트의 결과 링크", ["웹사이트에서는 결과 페이지를 저장하고 공유할 수 있도록 유형과 인코딩된(암호화되지 않은) 답변이 페이지 주소에 포함됩니다. 링크를 받은 사람은 누구나 그 결과를 볼 수 있습니다. 결과 링크를 열거나 새로 고치면 그 주소가 사이트를 호스팅하는 GitHub에도 전송됩니다."]],
      ["의견 양식을 보낼 때 전송되는 정보", ["의견 양식은 선택 사항입니다. 양식을 보내면 메시지와 주제, 그리고 직접 입력한 경우 이름과 역할이 암호화된 연결을 통해 Google Firebase(Cloud Firestore)가 호스팅하는 데이터베이스로 전송되어 개발자를 위해 보관됩니다. 의견을 읽고 반영하는 데에만 사용하며, 판매하거나 광고 목적으로 공유하지 않습니다. 다른 인터넷 서비스와 마찬가지로 메시지가 도착할 때 호스팅 업체가 IP 주소를 받습니다.", "민감한 정보는 적지 말아 주세요. 의견은 계정과 연결되지 않으므로, 삭제를 원하시면 보낸 시기와 내용을 대략 적어 다시 보내 주세요."]],
      ["콘텐츠 업데이트", ["웹사이트는 GitHub Pages에서 호스팅됩니다. 앱을 열면 새 콘텐츠가 있는지 웹사이트에 확인하고 내려받습니다. 이때 일반 웹페이지와 마찬가지로 GitHub가 IP 주소를 받으며, 자체 개인정보 처리방침에 따라 처리합니다. 검사 답변이나 식별자는 전송되지 않습니다."]],
      ["권한", ["진동: 일부 버튼을 누를 때 짧게 울립니다.", "인터넷: 새 콘텐츠를 받고, 의견을 보내고, 누른 참고 자료를 여는 데 사용합니다."]],
      ["다른 사이트로 연결되는 링크", ["지도자 소개에는 위키백과 같은 외부 참고 자료 링크가 있습니다. 해당 사이트에는 각자의 개인정보 처리방침이 적용됩니다."]],
      ["어린이", ["앱은 어린이의 개인정보를 요구하지 않습니다. 어린이는 의견 양식을 쓰기 전에 부모, 보호자 또는 교사에게 물어보세요."]],
      ["변경과 문의", ["방침이 바뀌면 위의 날짜도 바뀝니다. 문의는 앱의 의견 양식이나 스토어 페이지에 있는 개발자 연락처로 보내 주세요."]],
    ],
  },
} satisfies Record<"en" | "ko", { title: string; updated: string; sections: ReadonlyArray<[string, ReadonlyArray<string>]> }>;
