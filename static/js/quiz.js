/* EduTech Quiz Engine JS */
function calculateScore() {
  let score = 0;
  const total = 8;
 
  for (let i = 1; i <= total; i++) {
    const correctOption = document.querySelector('input[name="q'+i+'"].correct:checked');
    if (correctOption) score++;
  }
  
  const resultBox = document.getElementById("result");
  if (resultBox) {
    resultBox.style.display = "block";
    resultBox.innerText = "🎉 You scored " + score + " out of " + total + "!";
  }
}
