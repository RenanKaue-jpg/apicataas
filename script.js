async function searchCats() {
    const gallery = document.getElementById('gallery');
    const tag = document.getElementById('tag').value.trim();

    gallery.innerHTML = '';

    try {
        const response = await fetch(`https://cataas.com/api/cats?tags=${tag}`);

        if (!response.ok) {
            throw new Error('Erro na API');
        }

        const data = await response.json();

        if (data.length === 0) {
            gallery.innerHTML = '<p>Nenhum gato encontrado</p>';
            return;
        }

        // 🔥 pega um gato ALEATÓRIO da lista
        const randomIndex = Math.floor(Math.random() * data.length);
        const cat = data[randomIndex];

        const img = document.createElement('img');

        // 🔥 evita cache (imagem diferente sempre)
        img.src = `https://cataas.com/cat/${cat.id}?t=${Date.now()}`;

        img.className = 'cat-img';

        gallery.appendChild(img);

    } catch (error) {
        console.error(error);
        gallery.innerHTML = '<p>Erro ao carregar gato</p>';
    }
}

// Carrega ao abrir
searchCats();