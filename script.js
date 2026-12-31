const gh = 'https://github.com/Manideep685';
const projects = [
  ['Mutual Fund Analytics Platform', 'Bluestock capstone with Power BI dashboards and Python analysis of VaR, CVaR and Sharpe ratios.'],
  ['Bitcoin Market Sentiment', 'Analysis of Bitcoin market sentiment and trader behaviour.', gh + '/bitcoin-sentiment-trader-analysis'],
  ['Student Performance Prediction', 'A student performance prediction model, deployed on Render.'],
  ['MNIST CNN', 'Handwritten digit classification with a CNN in PyTorch.'],
  ['AI-Powered Chatbot', 'A chatbot built with Flask and Ollama (Gemma 2B).'],
  ['ST-GAT Model Prediction', 'Team project. I worked on data cleaning and feature engineering, and assisted with training and evaluation.']
];
const modal = document.querySelector('#modal');
for (const [title, text, url = gh] of projects) {
  const card = document.createElement('button');
  card.textContent = title;
  card.onclick = () => {
    modal.querySelector('h3').textContent = title;
    modal.querySelector('p').textContent = text;
    modal.querySelector('a').href = url;
    modal.showModal();
  };
  document.querySelector('#list').append(card);
}
const nav = document.querySelector('#nav'), menu = document.querySelector('#menu');
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
const root = document.documentElement;
root.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
document.querySelector('#theme').onclick = () => localStorage.setItem('theme', root.classList.toggle('dark') ? 'dark' : 'light');
