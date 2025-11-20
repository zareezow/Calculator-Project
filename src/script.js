  let count = 0;

        function render() {
            document.getElementById("count").textContent = count;
        }

        function increase() {
            count++;
            render();
        }

        function decrease() {
            count--;
            render();
        }

        function resetCounter() {
            count = 0;
            render();
        }

        
        const body = document.body;
        document.getElementById("toggleDark").addEventListener("click", () => {
            body.classList.toggle("bg-white");
            body.classList.toggle("text-black");
            body.classList.toggle("bg-gradient-to-b");
            body.classList.toggle("from-gray-900");
            body.classList.toggle("to-black");
        });