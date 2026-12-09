(() => {
    const english = {
        "歡迎來到我的個人網站": "Welcome to my Portfolio",
        "主頁": "Home", "關於我": "About Me", "活動事蹟": "Experience",
        "個人優勢": "Strengths", "成果展示": "Projects", "專題成果": "Featured Projects",
        "個人作業": "Coursework", "個人網站": "Personal Website", "作業4": "Assignment 4",
        "聯絡資訊": "Contact",
        "姓名:": "Name:", "學歷：": "Education:",
        "國立臺灣師範大學科技應用與人力資源發展學系，雙主修資訊工程學系（2024/09–2027/06，預計）": "National Taiwan Normal University, Department of Technology Application and Human Resource Development; double major in Computer Science and Information Engineering (Sep 2024–Jun 2027, expected)",
        "自大一入學起，即確立資訊工程為主要學習目標。具備 C、C++、Python 程式設計基礎，並有網路爬蟲、網站建置及互動式遊戲等專案實作經驗。": "I chose computer science as my primary focus from my first year. I have foundational experience in C, C++, and Python, along with hands-on projects in web scraping, website development, and interactive games.",
        "目前持續學習 Unix 系統操作與資訊安全相關知識，對資安檢測、漏洞資訊蒐集及自動化測試抱持高度興趣。": "I am continuing to learn Unix and information security, with a strong interest in security testing, vulnerability research, and automated testing.",
        "具備自主學習、資料整理及問題分析能力，並持有電腦硬體裝修與軟體應用丙級技術士證照。期望透過實習累積資安實務經驗，將所學應用於企業工作中，持續精進專業能力。": "I bring self-directed learning, information organization, and analytical skills, and hold Level C technician certificates in computer hardware maintenance and software applications. I hope to gain hands-on security experience through an internship and continue developing my skills in a professional setting.",
        "查看履歷": "View Resume",
        "程式語言": "Programming Languages", "• Python、C、C++": "• Python, C, C++",
        "• JavaScript": "• JavaScript", "• 基礎程式設計與問題分析": "• Programming fundamentals and problem analysis",
        "網頁開發與網站部署": "Web Development and Deployment",
        "• HTML、CSS、JavaScript、React": "• HTML, CSS, JavaScript, React",
        "• 個人網站建置與部署": "• Personal website development and deployment",
        "• GitHub 程式碼管理、Vercel 網站部署": "• GitHub version control and Vercel deployment",
        "• API 串接": "• API integration",
        "資訊安全與系統操作": "Cybersecurity and Systems",
        "持續學習": "Ongoing learning",
        "• 資訊安全基礎概念": "• Information security fundamentals",
        "• Unix / Linux 系統操作": "• Unix / Linux system operations",
        "• 資訊安全實驗操作與結果分析": "• Security lab exercises and results analysis",
        "• 基礎漏洞概念與安全性分析": "• Vulnerability fundamentals and security analysis",
        "資料蒐集與技術資訊整理": "Research and Technical Information",
        "• Python 網頁爬蟲": "• Python web scraping",
        "• 網頁資料擷取與 HTML 解析": "• Web data extraction and HTML parsing",
        "• 資料蒐集、整理與分析": "• Data collection, organization, and analysis",
        "• 技術文件查找與自主學習": "• Technical research and self-directed learning",
        "資料處理與文件應用": "Data and Office Tools",
        "• Microsoft Word、Excel、PowerPoint": "• Microsoft Word, Excel, and PowerPoint",
        "• 文件製作與資料整理": "• Document creation and information organization",
        "• 基礎資料分析": "• Basic data analysis",
        "個人工作能力": "Professional Skills",
        "• 自主學習與問題解決": "• Self-directed learning and problem solving",
        "• 細心負責與團隊合作": "• Attention to detail and teamwork",
        "• 溝通協調與時間管理": "• Communication, coordination, and time management",
        "• AI 輔助開發與除錯": "• AI-assisted development and debugging",
        "工作經驗": "Work Experience",
        "從診所與服務業工作中累積溝通協調、細心負責與現場應變能力，也持續將資訊領域所學延伸到程式實作與資訊安全。": "My clinic and service-industry roles have strengthened my communication, attention to detail, and ability to respond in fast-paced settings. I continue to apply what I learn in computing through programming and security projects.",
        "至今": "Present", "至": "to",
        "牙醫助理": "Dental Assistant", "恆美牙醫診所": "Hengmei Dental Clinic",
        "協助診所行政作業、器材準備與管理、病患接待及現場流程協調，在工作中培養細心、責任感與多工處理能力。": "Support clinic administration, prepare and manage equipment, welcome patients, and coordinate daily workflows. This role has strengthened my attention to detail, reliability, and ability to manage multiple tasks.",
        "餐酒館人員／吧台支援": "Bar and Floor Staff",
        "密室逃脫・神不在場有限公司": "Shen Bu Zai Chang Escape Room",
        "準備飲品並支援吧台與現場服務，配合團隊維持作業流程，提升顧客接待、溝通及現場應變能力。": "Prepare drinks and support bar and floor service. Work with the team to keep operations running smoothly while building customer service, communication, and adaptability.",
        "舉辦大型活動": "Large-Scale Event Organizer",
        "嘉義同鄉校友會總幹事": "Chiayi Alumni Association, Secretary-General",
        "主要負責舉辦兩的大型活動以及一個例會，充分的調配人員以及細心的規劃各個活動的流程與細節。 確保活動進行順利，具備行政處理、溝通協調以及組織管理等經驗。": "Organized two large events and a regular meeting, coordinating people and planning event workflows and details. Gained experience in administration, communication, and event coordination.",
        "餐飲服務人員／暑期工讀": "Food Service Assistant (Summer)",
        "宜家家居股份有限公司（IKEA）": "IKEA",
        "協助餐點準備、顧客服務與現場環境維護，並與團隊合作維持服務品質及工作流程。": "Helped prepare food, serve customers, and maintain the dining area while working with the team to uphold service quality and smooth operations.",
        "人生像一場冒險，而我的「技能欄」彷彿都點在好奇心與行動力。 遇到新挑戰時，我總是願意嘗試、學習，並在過程中找到自己的節奏。 同時，我喜歡與人交流、分享想法，讓每一次的合作都充滿火花與樂趣。": "I approach life with curiosity and initiative. I am willing to learn from new challenges, find a steady rhythm, and bring open communication and positive energy to teamwork.",
        "溝通表達": "Communication",
        "願意傾聽且耐心去溝通不同想法的人，同時我也樂於分享子己想法。": "I listen carefully, communicate patiently across different perspectives, and enjoy sharing ideas.",
        "學習能力強": "Adaptable Learner",
        "對於新事物、新環境的適應能力強，能夠快速吸收新的資訊並且靈活運用。": "I adapt well to new environments, learn new information quickly, and apply it effectively.",
        "積極主動": "Initiative",
        "遇到事情會主動出擊，不拖延，喜歡掌握行動的主導權。": "I take ownership, act proactively, and follow tasks through without unnecessary delay.",
        "勇於嘗試": "Willing to Try",
        "不怕挑戰與未知，願意跨出舒適圈以及樂於學習新的事物。": "I am open to challenges, step outside my comfort zone, and enjoy learning new things.",
        "好奇心強": "Curiosity",
        "對新的人、事與物充滿興趣，也喜歡探索各種領域與可能性。": "I enjoy exploring new ideas, people, and fields, and learning about different possibilities.",
        "非常樂觀": "Positive Outlook",
        "即使遇到不如意的事或者是困難，也能保持正向的態度，帶動周圍氣氛。": "I stay constructive through setbacks and help create a positive atmosphere around me.",
        "專案作品": "Projects", "線上作品": "Live Projects",
        "前端技術（React 學習中）": "Front-End Technologies (Learning React)",
        "成果展示": "Featured Projects", "以下是我的網站與互動應用專案。": "Selected website and interactive application projects.",
        "旅遊規劃網站": "Travel Planner Website",
        "整合地圖與行程規劃功能，打造直覺且便利的旅遊安排體驗。": "A travel planning experience that brings maps and itinerary planning together.",
        "開啟作品": "View Project", "密室逃脫－修道院": "Escape Room: The Abbey",
        "以修道院為背景，結合劇情、解謎與互動機制，打造沉浸式的密室逃脫遊戲。": "An immersive escape-room game set in an abbey, combining story, puzzles, and interactive mechanics.",
        "非常好色": "Creative Interactive App",
        "結合創意設計與互動操作，打造富有趣味性與視覺體驗的互動應用。": "An interactive application combining creative design with engaging visual experiences.",
        "生活剪影": "Life in Photos", "全部": "All", "出遊": "Travel", "活動": "Events", "我的生活": "Daily Life",
        "看海前的行程": "A Day by the Sea", "盪鞦韆": "On the Swing",
        "一年一次的旅遊": "Our Annual Trip", "小琉球之旅": "Xiaoliuqiu Trip",
        "畢旅": "Graduation Trip", "高中畢旅": "High School Graduation Trip",
        "SAS研習": "SAS Workshop", "SAS活動": "SAS Event",
        "無人機飛行": "Drone Flight", "無人機基地": "Drone Base",
        "老師捏的麵團": "Handmade Dough", "派提甜點社": "Pastry Club",
        "我的愛": "A Favorite", "蠟筆小新展": "Crayon Shin-chan Exhibition",
        "宮崎駿": "Miyazaki", "展覽": "Exhibition",
        "小時候的我": "When I Was Little", "(幼稚園的畢業照)": "(Kindergarten graduation photo)",
        "高中學測前的我": "Before the Entrance Exam", "(可以看背景圖啦)": "(Look at the background!)",
        "是現在的我喔": "Me Today",
        "聯絡資訊": "Contact",
        "想跟我交流、合作，或者只是聊聊生活與遊戲嗎？ 歡迎透過以下方式找到我：": "Interested in connecting, collaborating, or chatting about life and games? You can reach me here:",
        "台師大 科技系": "National Taiwan Normal University | Technology Application and Human Resource Development; double major in Computer Science and Information Engineering",
        "這是一個秘密": "A little secret",
        "Your Name": "姓名", "Your Email": "電子郵件", "Subject": "主旨", "Message": "訊息",
        "送出訊息": "Send Message",
        "All Rights Reserved": "All rights reserved",
        "Powered by": "Site template by",
        "Preview": "Preview", "More Details": "More details",
        "邱紫婕": "amy chiu",
        "國立臺灣師範大學科技應用與人力資源發展學系｜雙主修資訊工程學系": "National Taiwan Normal University, Department of Technology Application and Human Resource Development; double major in Computer Science and Information Engineering",
            "我重視持續學習與實作，也將服務及活動經驗中的溝通協調、問題分析與執行力帶入團隊合作。":"I value continuous learning and hands-on practice, bringing communication, problem analysis, and follow-through from my work and event experience into teamwork.",
        "主動學習":"Self-Directed Learning","持續學習 Unix 與資訊安全基礎，主動查找技術文件、整理資訊，並將新知應用於練習與專案。":"I continue learning Unix and security fundamentals, researching technical documentation, organizing information, and applying new knowledge in practice and projects.",
        "問題分析":"Problem Analysis","透過網路爬蟲、網站與互動遊戲專案，拆解需求、整理資料並逐步排查問題。":"Through web scraping, website, and interactive game projects, I break down requirements, organize data, and investigate issues step by step.",
        "溝通協作":"Communication and Collaboration","從診所、服務業與活動經驗中，培養傾聽需求、協調工作及團隊合作能力。":"My clinic, service, and event experience has helped me listen to needs, coordinate tasks, and work effectively with a team.",
        "執行與應變":"Execution and Adaptability","在現場服務與活動執行中處理多項工作，依流程調整優先順序，維持作業順暢。":"In service and event settings, I manage multiple tasks, adjust priorities, and help keep operations running smoothly."
};
    const chinese = {
        "Duis elementum consequat feugiat. In hac habitasse platea dictumst. Pellentesque habitant morbi tristique senectus malesuada fames turpis egestas.": "這張照片記錄了童年時期的一段回憶。",
        "Curabitur bibendum euismod augue, eu rutrum metus consectetur id. Duis lacus erat, gravida laoreet molestie eget, congue in erat.": "準備學測的日子裡，我持續為升學目標努力。",
        "Nulla at luctus ligula. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis enim quam, interdum nec turpis at, volutpat ultricies ligula.": "目前持續探索資訊領域，透過課程與專案累積實作經驗。"
    };
    const japanese = {
"歡迎來到我的個人網站":"ポートフォリオへようこそ","主頁":"ホーム","關於我":"プロフィール","活動事蹟":"職務経験","個人優勢":"強み","成果展示":"プロジェクト","專題成果":"主なプロジェクト","個人作業":"制作課題","個人網站":"個人サイト","作業4":"課題4","聯絡資訊":"お問い合わせ",
"姓名:":"氏名：","邱紫婕":"amy chiu","學歷：":"学歴：","查看履歷":"履歴書を見る","工作經驗":"職務経験","個人優勢":"強み","成果展示":"主なプロジェクト","聯絡資訊":"お問い合わせ",
"國立臺灣師範大學科技應用與人力資源發展學系，雙主修資訊工程學系（2024/09–2027/06，預計）":"国立台湾師範大学 技術応用・人的資源開発学系／情報工学系を第二専攻（2024年9月～2027年6月 卒業予定）",
"國立臺灣師範大學科技應用與人力資源發展學系｜雙主修資訊工程學系":"国立台湾師範大学 技術応用・人的資源開発学系／情報工学系を第二専攻",
"自大一入學起，即確立資訊工程為主要學習目標。具備 C、C++、Python 程式設計基礎，並有網路爬蟲、網站建置及互動式遊戲等專案實作經驗。":"大学入学時から情報工学を主な学習目標としています。C、C++、Pythonの基礎があり、Webスクレイピング、Webサイト制作、ゲーム制作の経験があります。",
"目前持續學習 Unix 系統操作與資訊安全相關知識，對資安檢測、漏洞資訊蒐集及自動化測試抱持高度興趣。":"Unixの操作と情報セキュリティを学び、セキュリティ検査、脆弱性情報の収集、自動テストに関心があります。",
"具備自主學習、資料整理及問題分析能力，並持有電腦硬體裝修與軟體應用丙級技術士證照。期望透過實習累積資安實務經驗，將所學應用於企業工作中，持續精進專業能力。":"自主学習、情報整理、問題分析が得意です。ハードウェア修理とソフトウェア活用の技術士丙級資格を保有。インターンシップで実務経験を積み、専門性を高めたいと考えています。",
"程式語言":"プログラミング言語","網頁開發與網站部署":"Web開発とデプロイ","資訊安全與系統操作":"情報セキュリティとシステム","資料蒐集與技術資訊整理":"情報収集と技術調査","資料處理與文件應用":"データ処理とオフィスツール","個人工作能力":"仕事のスキル",
"工作經驗":"職務経験","至今":"現在","牙醫助理":"歯科助手","餐酒館人員／吧台支援":"バー・フロアスタッフ","舉辦大型活動":"大型イベント運営","餐飲服務人員／暑期工讀":"飲食サービススタッフ（夏季）",
"溝通表達":"コミュニケーション","學習能力強":"学習力","積極主動":"主体性","勇於嘗試":"挑戦する姿勢","好奇心強":"好奇心","非常樂觀":"前向きな姿勢",
"專案作品":"プロジェクト","線上作品":"公開作品","前端技術（React 學習中）":"フロントエンド技術（React学習中）","以下是我的網站與互動應用專案。":"Webサイトとインタラクティブアプリの制作実績です。",
"旅遊規劃網站":"旅行プランニングサイト","密室逃脫－修道院":"脱出ゲーム：修道院","開啟作品":"作品を見る","生活剪影":"日常の写真","小時候的我":"子どもの頃","聯絡資訊":"お問い合わせ",
"想跟我交流、合作，或者只是聊聊生活與遊戲嗎？ 歡迎透過以下方式找到我：":"交流や協業、日常やゲームのお話も歓迎です。こちらからご連絡ください。","這是一個秘密":"秘密です",
        "至":"～","恆美牙醫診所":"恒美歯科クリニック","密室逃脫・神不在場有限公司":"神不在場 エスケープルーム","嘉義同鄉校友會總幹事":"嘉義同郷校友会 事務局長","宜家家居股份有限公司（IKEA）":"IKEA",
        "從診所與服務業工作中累積溝通協調、細心負責與現場應變能力，也持續將資訊領域所學延伸到程式實作與資訊安全。":"診療所やサービス業の経験を通じて、調整力、丁寧さ、現場対応力を身につけました。情報セキュリティの実践学習も続けています。",
        "協助診所行政作業、器材準備與管理、病患接待及現場流程協調，在工作中培養細心、責任感與多工處理能力。":"診療所の事務、器材管理、患者対応、業務調整を担当。丁寧さ、責任感、複数業務への対応力を培いました。",
        "準備飲品並支援吧台與現場服務，配合團隊維持作業流程，提升顧客接待、溝通及現場應變能力。":"ドリンク準備と接客を担当。チームで運営を支え、接客力と臨機応変な対応力を高めました。",
        "主要負責舉辦兩的大型活動以及一個例會，充分的調配人員以及細心的規劃各個活動的流程與細節。 確保活動進行順利，具備行政處理、溝通協調以及組織管理等經驗。":"大型イベント2回と定例会を運営。人員配置や進行計画を行い、事務、調整、運営管理の経験を積みました。",
        "協助餐點準備、顧客服務與現場環境維護，並與團隊合作維持服務品質及工作流程。":"料理の準備、接客、環境整備を担当し、チームでサービス品質を支えました。",
        "願意傾聽且耐心去溝通不同想法的人，同時我也樂於分享子己想法。":"相手の考えに耳を傾け、丁寧に対話し、自分のアイデアも共有します。","對於新事物、新環境的適應能力強，能夠快速吸收新的資訊並且靈活運用。":"新しい環境に適応し、情報を素早く吸収して活用できます。","遇到事情會主動出擊，不拖延，喜歡掌握行動的主導權。":"自ら行動し、責任を持って最後まで取り組みます。","不怕挑戰與未知，願意跨出舒適圈以及樂於學習新的事物。":"未知のことにも挑戦し、新しい知識を学ぶことを楽しみます。","對新的人、事與物充滿興趣，也喜歡探索各種領域與可能性。":"新しい物事に関心を持ち、幅広い分野を探求します。","即使遇到不如意的事或者是困難，也能保持正向的態度，帶動周圍氣氛。":"困難なときも前向きに考え、周囲と協力します。",
        "整合地圖與行程規劃功能，打造直覺且便利的旅遊安排體驗。":"地図と旅程計画を組み合わせた、使いやすい旅行計画サイトです。","以修道院為背景，結合劇情、解謎與互動機制，打造沉浸式的密室逃脫遊戲。":"修道院を舞台に、物語、謎解き、操作を組み合わせた脱出ゲームです。","結合創意設計與互動操作，打造富有趣味性與視覺體驗的互動應用。":"創造的なデザインと操作性を組み合わせたインタラクティブアプリです。",
        "• Python、C、C++":"• Python、C、C++","• JavaScript":"• JavaScript","• 基礎程式設計與問題分析":"• プログラミング基礎と問題分析",
        "• HTML、CSS、JavaScript、React":"• HTML、CSS、JavaScript、React","• 個人網站建置與部署":"• 個人サイトの制作と公開","• GitHub 程式碼管理、Vercel 網站部署":"• GitHubでのコード管理、Vercelへのデプロイ","• API 串接":"• API連携",
        "持續學習":"継続して学習中","• 資訊安全基礎概念":"• 情報セキュリティの基礎","• Unix / Linux 系統操作":"• Unix / Linuxの操作","• 資訊安全實驗操作與結果分析":"• セキュリティ演習と結果分析","• 基礎漏洞概念與安全性分析":"• 脆弱性の基礎とセキュリティ分析",
        "• Python 網頁爬蟲":"• PythonによるWebスクレイピング","• 網頁資料擷取與 HTML 解析":"• Webデータ取得とHTML解析","• 資料蒐集、整理與分析":"• データ収集・整理・分析","• 技術文件查找與自主學習":"• 技術資料の調査と自主学習",
        "• Microsoft Word、Excel、PowerPoint":"• Microsoft Word、Excel、PowerPoint","• 文件製作與資料整理":"• 文書作成と情報整理","• 基礎資料分析":"• 基礎データ分析","• 自主學習與問題解決":"• 自主学習と問題解決","• 細心負責與團隊合作":"• 丁寧さとチームワーク","• 溝通協調與時間管理":"• 調整力・対話力・時間管理","• AI 輔助開發與除錯":"• AIを活用した開発とデバッグ",
        "我重視持續學習與實作，也將服務及活動經驗中的溝通協調、問題分析與執行力帶入團隊合作。":"継続的な学習と実践を大切にし、仕事やイベントで培った調整力、分析力、実行力をチームに活かします。",
        "主動學習":"自主学習","持續學習 Unix 與資訊安全基礎，主動查找技術文件、整理資訊，並將新知應用於練習與專案。":"Unixと情報セキュリティの基礎を学び、技術資料を調べて整理し、新しい知識を演習やプロジェクトに活用しています。",
        "問題分析":"問題分析","透過網路爬蟲、網站與互動遊戲專案，拆解需求、整理資料並逐步排查問題。":"Webスクレイピング、サイト制作、ゲーム制作を通じて、要件を整理し、データをまとめ、問題を順に調査します。",
        "溝通協作":"対話と協力","從診所、服務業與活動經驗中，培養傾聽需求、協調工作及團隊合作能力。":"診療所、サービス業、イベントの経験を通じて、要望を聞き、業務を調整し、チームで協力する力を培いました。",
        "執行與應變":"実行力と対応力","在現場服務與活動執行中處理多項工作，依流程調整優先順序，維持作業順暢。":"接客やイベント運営で複数の業務を担当し、優先順位を調整しながら円滑な進行を支えます。"
};
    const spanish = {
"歡迎來到我的個人網站":"Bienvenidos a mi portafolio","主頁":"Inicio","關於我":"Sobre mí","活動事蹟":"Experiencia","個人優勢":"Fortalezas","成果展示":"Proyectos","專題成果":"Proyectos destacados","個人作業":"Proyectos de curso","個人網站":"Sitio personal","作業4":"Proyecto 4","聯絡資訊":"Contacto",
"姓名:":"Nombre:","邱紫婕":"amy chiu","學歷：":"Formación:","查看履歷":"Ver currículum","工作經驗":"Experiencia laboral","成果展示":"Proyectos destacados","聯絡資訊":"Contacto",
"國立臺灣師範大學科技應用與人力資源發展學系，雙主修資訊工程學系（2024/09–2027/06，預計）":"Universidad Nacional Normal de Taiwán, Departamento de Aplicación Tecnológica y Desarrollo de Recursos Humanos; doble especialización en Informática e Ingeniería de la Información (sep. de 2024–jun. de 2027, previsto)",
"國立臺灣師範大學科技應用與人力資源發展學系｜雙主修資訊工程學系":"Universidad Nacional Normal de Taiwán, Departamento de Aplicación Tecnológica y Desarrollo de Recursos Humanos; doble especialización en Informática e Ingeniería de la Información",
"自大一入學起，即確立資訊工程為主要學習目標。具備 C、C++、Python 程式設計基礎，並有網路爬蟲、網站建置及互動式遊戲等專案實作經驗。":"Desde mi primer año, definí la informática como mi objetivo principal. Tengo conocimientos básicos de C, C++ y Python, y experiencia en web scraping, desarrollo web y juegos interactivos.",
"目前持續學習 Unix 系統操作與資訊安全相關知識，對資安檢測、漏洞資訊蒐集及自動化測試抱持高度興趣。":"Sigo aprendiendo Unix y seguridad informática. Me interesan las pruebas de seguridad, la investigación de vulnerabilidades y las pruebas automatizadas.",
"具備自主學習、資料整理及問題分析能力，並持有電腦硬體裝修與軟體應用丙級技術士證照。期望透過實習累積資安實務經驗，將所學應用於企業工作中，持續精進專業能力。":"Tengo habilidades de aprendizaje autónomo, organización de información y análisis de problemas. Poseo certificaciones técnicas de nivel C en hardware y software. Busco adquirir experiencia práctica en seguridad mediante una pasantía.",
"程式語言":"Lenguajes de programación","網頁開發與網站部署":"Desarrollo y publicación web","資訊安全與系統操作":"Seguridad y sistemas","資料蒐集與技術資訊整理":"Investigación e información técnica","資料處理與文件應用":"Datos y herramientas de oficina","個人工作能力":"Habilidades profesionales",
"工作經驗":"Experiencia laboral","至今":"Actualidad","牙醫助理":"Asistente dental","餐酒館人員／吧台支援":"Personal de bar y sala","舉辦大型活動":"Organización de eventos","餐飲服務人員／暑期工讀":"Asistente de servicio de alimentos (verano)",
"溝通表達":"Comunicación","學習能力強":"Facilidad para aprender","積極主動":"Iniciativa","勇於嘗試":"Disposición para probar","好奇心強":"Curiosidad","非常樂觀":"Actitud positiva",
"專案作品":"Proyectos","線上作品":"Proyectos en línea","前端技術（React 學習中）":"Tecnologías frontend (aprendiendo React)","以下是我的網站與互動應用專案。":"Una selección de sitios web y aplicaciones interactivas.",
"旅遊規劃網站":"Planificador de viajes","密室逃脫－修道院":"Escape Room: La Abadía","開啟作品":"Ver proyecto","生活剪影":"Vida en fotos","小時候的我":"Cuando era pequeña","聯絡資訊":"Contacto",
"想跟我交流、合作，或者只是聊聊生活與遊戲嗎？ 歡迎透過以下方式找到我：":"¿Quieres conversar, colaborar o hablar sobre la vida y los videojuegos? Puedes contactarme aquí.","這是一個秘密":"Es un secreto",
        "至":"a","恆美牙醫診所":"Clínica Dental Hengmei","密室逃脫・神不在場有限公司":"Escape Room Shen Bu Zai Chang","嘉義同鄉校友會總幹事":"Asociación de Exalumnos de Chiayi, Secretaria General","宜家家居股份有限公司（IKEA）":"IKEA",
        "從診所與服務業工作中累積溝通協調、細心負責與現場應變能力，也持續將資訊領域所學延伸到程式實作與資訊安全。":"Mis empleos en clínica y servicios fortalecieron mi comunicación, atención al detalle y capacidad de adaptación. También aplico lo aprendido en proyectos de programación y seguridad.",
        "協助診所行政作業、器材準備與管理、病患接待及現場流程協調，在工作中培養細心、責任感與多工處理能力。":"Apoyo la administración, preparo equipos, recibo pacientes y coordino procesos. He fortalecido la atención al detalle, la responsabilidad y la multitarea.",
        "準備飲品並支援吧台與現場服務，配合團隊維持作業流程，提升顧客接待、溝通及現場應變能力。":"Preparo bebidas y apoyo el servicio. Colaboro con el equipo y mejoro la atención al cliente y la capacidad de respuesta.",
        "主要負責舉辦兩的大型活動以及一個例會，充分的調配人員以及細心的規劃各個活動的流程與細節。 確保活動進行順利，具備行政處理、溝通協調以及組織管理等經驗。":"Organicé dos eventos grandes y una reunión, coordinando al equipo y planificando procesos. Adquirí experiencia en administración, comunicación y organización.",
        "協助餐點準備、顧客服務與現場環境維護，並與團隊合作維持服務品質及工作流程。":"Apoyé la preparación de alimentos, la atención al cliente y el mantenimiento del espacio, colaborando para ofrecer un buen servicio.",
        "願意傾聽且耐心去溝通不同想法的人，同時我也樂於分享子己想法。":"Escucho con atención, dialogo con paciencia y comparto mis ideas.","對於新事物、新環境的適應能力強，能夠快速吸收新的資訊並且靈活運用。":"Me adapto a nuevos entornos, aprendo rápido y aplico la información eficazmente.","遇到事情會主動出擊，不拖延，喜歡掌握行動的主導權。":"Tomo la iniciativa, asumo responsabilidades y doy seguimiento a las tareas.","不怕挑戰與未知，願意跨出舒適圈以及樂於學習新的事物。":"Acepto retos, salgo de mi zona de confort y disfruto aprender.","對新的人、事與物充滿興趣，也喜歡探索各種領域與可能性。":"Me interesa explorar nuevas ideas, personas, áreas y posibilidades.","即使遇到不如意的事或者是困難，也能保持正向的態度，帶動周圍氣氛。":"Mantengo una actitud constructiva ante las dificultades y contribuyo a un ambiente positivo.",
        "整合地圖與行程規劃功能，打造直覺且便利的旅遊安排體驗。":"Una herramienta práctica para organizar viajes con mapas e itinerarios.","以修道院為背景，結合劇情、解謎與互動機制，打造沉浸式的密室逃脫遊戲。":"Juego inmersivo ambientado en una abadía, con historia, acertijos e interacción.","結合創意設計與互動操作，打造富有趣味性與視覺體驗的互動應用。":"Aplicación interactiva que combina diseño creativo y una experiencia visual atractiva.",
        "• Python、C、C++":"• Python, C y C++","• JavaScript":"• JavaScript","• 基礎程式設計與問題分析":"• Fundamentos de programación y análisis de problemas",
        "• HTML、CSS、JavaScript、React":"• HTML, CSS, JavaScript y React","• 個人網站建置與部署":"• Creación y publicación web","• GitHub 程式碼管理、Vercel 網站部署":"• GitHub y despliegue con Vercel","• API 串接":"• Integración de API",
        "持續學習":"Aprendizaje continuo","• 資訊安全基礎概念":"• Fundamentos de seguridad informática","• Unix / Linux 系統操作":"• Sistemas Unix / Linux","• 資訊安全實驗操作與結果分析":"• Prácticas de seguridad y análisis","• 基礎漏洞概念與安全性分析":"• Vulnerabilidades y análisis de seguridad",
        "• Python 網頁爬蟲":"• Web scraping con Python","• 網頁資料擷取與 HTML 解析":"• Extracción web y análisis HTML","• 資料蒐集、整理與分析":"• Recopilación y análisis de datos","• 技術文件查找與自主學習":"• Investigación técnica y aprendizaje autónomo",
        "• Microsoft Word、Excel、PowerPoint":"• Microsoft Word, Excel y PowerPoint","• 文件製作與資料整理":"• Documentación y organización de información","• 基礎資料分析":"• Análisis básico de datos","• 自主學習與問題解決":"• Aprendizaje autónomo y resolución de problemas","• 細心負責與團隊合作":"• Atención al detalle y trabajo en equipo","• 溝通協調與時間管理":"• Comunicación y gestión del tiempo","• AI 輔助開發與除錯":"• Desarrollo y depuración con IA",
        "我重視持續學習與實作，也將服務及活動經驗中的溝通協調、問題分析與執行力帶入團隊合作。":"Valoro el aprendizaje continuo y la práctica, y aporto al equipo la comunicación, el análisis y la capacidad de ejecución que he desarrollado en trabajos y eventos.",
        "主動學習":"Aprendizaje autónomo","持續學習 Unix 與資訊安全基礎，主動查找技術文件、整理資訊，並將新知應用於練習與專案。":"Sigo aprendiendo Unix y seguridad informática, consulto documentación técnica, organizo información y aplico lo aprendido en prácticas y proyectos.",
        "問題分析":"Análisis de problemas","透過網路爬蟲、網站與互動遊戲專案，拆解需求、整理資料並逐步排查問題。":"En proyectos de scraping, sitios web y juegos interactivos, desgloso requisitos, organizo datos e investigo problemas paso a paso.",
        "溝通協作":"Comunicación y colaboración","從診所、服務業與活動經驗中，培養傾聽需求、協調工作及團隊合作能力。":"Mis experiencias en clínica, servicios y eventos me han ayudado a escuchar necesidades, coordinar tareas y colaborar en equipo.",
        "執行與應變":"Ejecución y adaptación","在現場服務與活動執行中處理多項工作，依流程調整優先順序，維持作業順暢。":"En atención al cliente y eventos, gestiono varias tareas, ajusto prioridades y ayudo a mantener las operaciones fluidas."
};

    const originals = new WeakMap();
    const originalAttrs = new WeakMap();

    function normalize(value) {
        return value.replace(/\s+/g, " ").trim();
    }

    function translateText(lang) {
        const dicts = {en:english, ja:japanese, es:spanish};
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement || node.parentElement.closest("script,style")) continue;
            if (!originals.has(node)) originals.set(node,node.nodeValue);
            const original=originals.get(node), key=normalize(original);
            if (!key) continue;
            const value=lang==="zh-TW" ? (chinese[key]||original) : ((dicts[lang]&&dicts[lang][key])||english[key]||original);
            node.nodeValue=original.match(/^\s*/)[0]+value+original.match(/\s*$/)[0];
        }
    }

    function translateAttributes(lang) {
        const maps={placeholder:{
            "Your Name":{"zh-TW":"姓名",en:"Your Name",ja:"お名前",es:"Nombre"},
            "Your Email":{"zh-TW":"電子郵件",en:"Your Email",ja:"メールアドレス",es:"Correo electrónico"},
            "Subject":{"zh-TW":"主旨",en:"Subject",ja:"件名",es:"Asunto"},
            "Message":{"zh-TW":"訊息",en:"Message",ja:"メッセージ",es:"Mensaje"}
        },title:{
            "Preview":{"zh-TW":"預覽",en:"Preview",ja:"プレビュー",es:"Vista previa"},
            "More Details":{"zh-TW":"更多資訊",en:"More Details",ja:"詳細を見る",es:"Más información"}
        },alt:{
            "Anamul Hasan":{"zh-TW":"個人照片",en:"Profile photo",ja:"プロフィール写真",es:"Foto de perfil"},
            "邱紫婕":{"zh-TW":"個人照片",en:"Profile photo",ja:"プロフィール写真",es:"Foto de perfil"}
        }};
        Object.keys(maps).forEach(attr=>document.querySelectorAll("["+attr+"]").forEach(el=>{
            let saved=originalAttrs.get(el); if(!saved){saved={};originalAttrs.set(el,saved);}
            if(!(attr in saved))saved[attr]=el.getAttribute(attr);
            const source=saved[attr], entry=Object.values(maps[attr]).find(x=>Object.values(x).includes(source));
            if(entry)el.setAttribute(attr,entry[lang]||source);
        }));
    }

    function setLanguage(lang,persist) {
        if(!["zh-TW","en","ja","es"].includes(lang))lang="zh-TW";
        translateText(lang);translateAttributes(lang);document.documentElement.lang=lang;
        document.title=({"zh-TW":"我的個人網站",en:"Amy Chiu's Portfolio",ja:"amy chiu｜ポートフォリオ",es:"Portafolio de amy chiu"})[lang];
        document.querySelectorAll(".language-selector").forEach(select=>{select.value=lang;select.setAttribute("aria-label",({"zh-TW":"語言",en:"Language",ja:"言語",es:"Idioma"})[lang]);});
        if(persist){try{localStorage.setItem("siteLanguage",lang);}catch(error){}}
    }
    document.addEventListener("click", (event) => {
        const toggle = event.target.closest(".strength-toggle");
        if (!toggle) return;
        const card = toggle.closest(".strength-card");
        const detail = card.querySelector(".strength-detail");
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        detail.setAttribute("aria-hidden", String(expanded));
        card.classList.toggle("is-open", !expanded);
    });
    document.addEventListener("change",event=>{const select=event.target.closest(".language-selector");if(select)setLanguage(select.value,true);});
    document.addEventListener("DOMContentLoaded",()=>{let saved="zh-TW";try{saved=localStorage.getItem("siteLanguage")||"zh-TW";}catch(error){}setLanguage(saved,false);});
})();