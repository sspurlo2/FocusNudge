//handle button click and timer logic

document.getElementById('testButton').addEventListener('click', () => {
            alert('Button Clicked!');
        });

document.getElementById("simulateTabSwitch").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "simulateTabSwitch" });
});
