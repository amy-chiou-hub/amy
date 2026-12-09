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
        "Send Message": "送出訊息",
        "All Rights Reserved": "All rights reserved",
        "Powered by": "Site template by",
        "Preview": "Preview", "More Details": "More details"
    };
    const chinese = {
        "Duis elementum consequat feugiat. In hac habitasse platea dictumst. Pellentesque habitant morbi tristique senectus malesuada fames turpis egestas.": "這張照片記錄了童年時期的一段回憶。",
        "Curabitur bibendum euismod augue, eu rutrum metus consectetur id. Duis lacus erat, gravida laoreet molestie eget, congue in erat.": "準備學測的日子裡，我持續為升學目標努力。",
        "Nulla at luctus ligula. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis enim quam, interdum nec turpis at, volutpat ultricies ligula.": "目前持續探索資訊領域，透過課程與專案累積實作經驗。"
    };
    const originals = new WeakMap();
    const originalAttrs = new WeakMap();

    function normalize(value) {
        return value.replace(/\s+/g, " ").trim();
    }

    function translateText(lang) {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement || node.parentElement.closest("script, style")) continue;
            if (!originals.has(node)) originals.set(node, node.nodeValue);
            const original = originals.get(node);
            const key = normalize(original);
            if (!key) continue;
            const translated = lang === "en" ? (english[key] || original) : (chinese[key] || original);
            const leading = original.match(/^\s*/)[0];
            const trailing = original.match(/\s*$/)[0];
            node.nodeValue = leading + translated + trailing;
        }
    }

    function translateAttributes(lang) {
        const localizations = {
            placeholder: {
                "Your Name": { en: "Your Name", zh: "姓名" },
                "Your Email": { en: "Your Email", zh: "電子郵件" },
                "Subject": { en: "Subject", zh: "主旨" },
                "Message": { en: "Message", zh: "訊息" }
            },
            title: {
                "Preview": { en: "Preview", zh: "預覽" },
                "More Details": { en: "More Details", zh: "更多資訊" }
            },
            alt: {
                "Anamul Hasan": { en: "Profile photo", zh: "個人照片" },
                "邱紫婕": { en: "Profile photo", zh: "個人照片" }
            }
        };
        Object.keys(localizations).forEach((attribute) => {
            document.querySelectorAll("[" + attribute + "]").forEach((element) => {
                let saved = originalAttrs.get(element);
                if (!saved) {
                    saved = {};
                    originalAttrs.set(element, saved);
                }
                if (!(attribute in saved)) saved[attribute] = element.getAttribute(attribute);
                const original = saved[attribute];
                const entries = localizations[attribute];
                const localization = entries[original] || Object.values(entries).find(
                    (entry) => entry.en === original || entry.zh === original
                );
                if (localization) element.setAttribute(attribute, localization[lang === "en" ? "en" : "zh"]);
            });
        });
    }

    function setLanguage(lang, persist) {
        translateText(lang);
        translateAttributes(lang);
        document.documentElement.lang = lang === "en" ? "en" : "zh-TW";
        document.title = lang === "en" ? "Amy's Portfolio" : "我的個人網站";
        document.querySelectorAll(".language-toggle").forEach((button) => {
            button.textContent = lang === "en" ? "中文" : "EN";
            button.setAttribute("aria-label", lang === "en" ? "Switch to Chinese" : "Switch to English");
            button.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
        });
        if (persist) {
            try { localStorage.setItem("siteLanguage", lang); } catch (error) {}
        }
    }

    document.addEventListener("click", (event) => {
        const button = event.target.closest(".language-toggle");
        if (!button) return;
        const current = document.documentElement.lang === "en" ? "en" : "zh-TW";
        setLanguage(current === "en" ? "zh-TW" : "en", true);
    });

    document.addEventListener("DOMContentLoaded", () => {
        let saved = "zh-TW";
        try { saved = localStorage.getItem("siteLanguage") || "zh-TW"; } catch (error) {}
        setLanguage(saved === "en" ? "en" : "zh-TW", false);
    });
})();