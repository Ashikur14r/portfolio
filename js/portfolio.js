const cloudDescriptions = {
    linux: ['Foundations', 'Linux and Bash for automation, command line tasks and system monitoring.'],
    network: ['Hands-on labs', 'Two-VM labs, static IPs and connectivity tools helped me practice networking fundamentals.'],
    aws: ['Currently learning', 'Studying AWS Cloud Fundamentals, including VPCs, EC2, RDS and load balancing.']
};

const cloudButtons = [...document.querySelectorAll('[data-cloud-step]')];
const cloudCaption = document.querySelector('#cloud-caption-text');
for (const button of cloudButtons) {
    button.addEventListener('click', () => {
        for (const item of cloudButtons) item.setAttribute('aria-pressed', String(item === button));
        const [status, description] = cloudDescriptions[button.dataset.cloudStep];
        document.querySelector('#cloud-status').textContent = status;
        cloudCaption.textContent = description;
    });
}
const footerYear = document.getElementById("footer-year");
if (footerYear) footerYear.textContent = new Date().getFullYear();
