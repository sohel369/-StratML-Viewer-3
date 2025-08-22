document.addEventListener('DOMContentLoaded', () => {
    const toggleThemeBtn = document.getElementById('toggle-theme');
    const expandAllBtn = document.getElementById('expand-all');
    const collapseAllBtn = document.getElementById('collapse-all');
    const tocItems = document.querySelectorAll('.toc-item');
    const showChartBtn = document.getElementById('show-chart');
    const chartCanvas = document.getElementById('chart-canvas');
    let chartInstance = null;

    // Theme toggle
    toggleThemeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        toggleThemeBtn.setAttribute('aria-pressed', document.body.classList.contains('dark-theme'));
    });

    // Expand/Collapse ToC
    tocItems.forEach(item => {
        const category = item.querySelector('.toc-category');
        if (category) {
            category.addEventListener('click', () => {
                item.classList.toggle('active');
            });
        }
    });

    expandAllBtn.addEventListener('click', () => {
        tocItems.forEach(item => {
            const sublist = item.querySelector('.toc-sublist');
            if (sublist) item.classList.add('active');
        });
    });

    collapseAllBtn.addEventListener('click', () => {
        tocItems.forEach(item => {
            item.classList.remove('active');
        });
    });

    // Chart functionality
    const chartData = {
        labels: ['Education', 'Health', 'Governance', 'Infra', 'Econ Growth', 'Agriculture', 'Other', 'Admin'],
        datasets: [{
            label: 'Budget Allocation (M$)',
            data: [50, 30, 20, 40, 35, 25, 15, 10],
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF', '#FF5733'],
            borderWidth: 1
        }]
    };

    showChartBtn.addEventListener('click', () => {
        if (chartInstance) chartInstance.destroy();
        chartCanvas.style.display = 'block';
        chartInstance = new Chart(chartCanvas.getContext('2d'), {
            type: 'bar',
            data: chartData,
            options: {
                scales: { y: { beginAtZero: true } }
            }
        });
    });
});