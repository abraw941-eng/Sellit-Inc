    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    // Display products
    const productList = document.getElementById("product-list");
    const products = JSON.parse(localStorage.getItem("products")) || [];

    if (products.length === 0) {
      productList.innerHTML = "<h3 style='text-align:center; color:#475569;'>No products added yet.</h3>";
    } else {
      products.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("product");
        div.innerHTML = `
          <img src="${p.image}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p><strong>₦${p.price}</strong></p>
          <p>${p.description}</p>
        `;
        productList.appendChild(div);
      });
    }
  

    // Product rendering
    const productGrid = document.getElementById("productGrid");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortPrice = document.getElementById("sortPrice");

    function renderProducts() {
      let products = JSON.parse(localStorage.getItem("products")) || [];
      const searchValue = searchInput.value.toLowerCase();
      const categoryValue = categoryFilter.value;
      const sortValue = sortPrice.value;

      // Filter by search and category
      let filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchValue) ||
        p.desc.toLowerCase().includes(searchValue)
      );
      if (categoryValue) {
        filtered = filtered.filter(p => p.category === categoryValue);
      }

      // Sort by price
      if (sortValue === "low") {
        filtered.sort((a,b) => a.price - b.price);
      } else if (sortValue === "high") {
        filtered.sort((a,b) => b.price - a.price);
      }

      // Clear previous
      productGrid.innerHTML = "";

      if (filtered.length === 0) {
        productGrid.innerHTML = `<p style="text-align:center;color:#64748b;">No products found.</p>`;
        return;
      }

      filtered.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
          <img src="${p.image}" alt="${p.name}">
          <div class="product-info">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <p><span>₦${p.price}</span> — ${p.category}</p>
          </div>
        `;
        productGrid.appendChild(card);
      });
    }

    searchInput.addEventListener("input", renderProducts);
    categoryFilter.addEventListener("change", renderProducts);
    sortPrice.addEventListener("change", renderProducts);
    window.onload = renderProducts;