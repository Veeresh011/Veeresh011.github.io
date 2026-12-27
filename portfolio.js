document.getElementById('year').textContent = new Date().getFullYear();

const copyBtn = document.getElementById('copyEmail');
copyBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText('vmhosamani21@gmail.com');
  copyBtn.textContent = 'Copied!';
});

document.querySelector('.btn').addEventListener('click',()=>{
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
});