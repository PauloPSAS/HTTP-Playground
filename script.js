let selectedMethod = 'GET';

const methodBtns = document.querySelectorAll('.method-btn');
const bodyGroup = document.getElementById('bodyGroup');
const sendBtn = document.getElementById('sendBtn');
const responseArea = document.getElementById('responseArea');
const urlInput = document.getElementById('url');
const bodyInput = document.getElementById('body');

methodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        methodBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        selectedMethod = btn.dataset.method;

        bodyGroup.style.display =
            ['POST', 'PUT', 'PATCH'].includes(selectedMethod)
                ? 'block'
                : 'none';
    });
});

sendBtn.addEventListener('click', async () => {
    const url = urlInput.value.trim();

    if (!url) {
        alert('Informe uma URL válida');
        return;
    }

    responseArea.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Enviando ${selectedMethod}...</p>
        </div>
    `;

    try {
        const options = {
            method: selectedMethod,
            headers: { 'Content-Type': 'application/json' }
        };

        if (['POST', 'PUT', 'PATCH'].includes(selectedMethod) && bodyInput.value) {
            options.body = bodyInput.value;
        }

        const start = performance.now();
        const response = await fetch(url, options);
        const duration = (performance.now() - start).toFixed(2);

        const contentType = response.headers.get('content-type');
        const data =
            selectedMethod === 'HEAD'
                ? 'HEAD request - no body'
                : contentType?.includes('application/json')
                    ? await response.json()
                    : await response.text();

        responseArea.innerHTML = `
            <span class="status-badge ${response.ok ? 'status-success' : 'status-error'}">
                ${response.status} ${response.statusText}
            </span>
            <span class="status-badge status-info">⏱ ${duration}ms</span>

            <pre>${JSON.stringify(data, null, 2)}</pre>
        `;
    } catch (err) {
        responseArea.innerHTML = `
            <span class="status-badge status-error">ERRO</span>
            <pre>${err.message}</pre>
        `;
    }
});
