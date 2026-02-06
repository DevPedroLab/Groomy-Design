
        const toggleSidebar = () => {
            const asideDocument = document.getElementsByTagName("aside")[0];
            asideDocument.classList.toggle("opened");
            asideDocument.classList.toggle("closed");
        };
        const typingEffect = (text, element, speed) => {
            const alpha = text.split("");
            let current = [];
            let index = 0;
            const interval = setInterval(() => {
                if (index < alpha.length) {
                    current.push(alpha[index]);
                    element.innerHTML = current.join("") + `<span class="cursor-line" aria-hidden="true">|</span>`;
                    index++;
                } else {
                    clearInterval(interval);
                    element.innerHTML = current.join("");
                };
            }, speed);
        };
        window.onload = () => {
            const docs = document.getElementsByClassName("aside-actions");

            for (let i = 0; i < docs.length; i++) {
                docs[i].addEventListener("click", toggleSidebar);
            };

            const typingDoc = document.querySelector("#typing-text");
            typingEffect("Connecting brands and real results!", typingDoc, 125);
        };