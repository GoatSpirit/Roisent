const footer = document.querySelector('.site_footer');

const observer = new ResizeObserver(() => {
  document.documentElement.style.setProperty(
    '--footer-height',
    `${footer.offsetHeight}px`,
    console.log(`Footer height updated: ${footer.offsetHeight}px`)
  );
});

observer.observe(footer);


