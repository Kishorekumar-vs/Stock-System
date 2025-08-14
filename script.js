 function Login() {
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const errorMsg = document.getElementById("errorMsg");

      if (username === "admin" && password === "admin@123") {
        // Store data in localStorage
        localStorage.setItem("username", username);
        localStorage.setItem("isLoggedIn", "true");

        errorMsg.style.color = "green";
        errorMsg.innerText = "Login successful!";

        setTimeout(() => {
          window.location.href = "product.html"; 
        }, 1000);

      } else {
        errorMsg.style.color = "red";
        errorMsg.innerText = "Invalid username or password.";
      }
    }


    // product

    const form = document.getElementById('productForm');
    const tableBody = document.querySelector('#productTable tbody');
    const productCount = document.getElementById('productCount');

    // Load existing products
    let products = JSON.parse(localStorage.getItem('products')) || [];

    function updateTable() {
      tableBody.innerHTML = '';
      products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${product.name}</td>
          <td>${product.price}</td>
          <td>${product.stock}</td>
          <td>${product.description}</td>
        `;
        tableBody.appendChild(row);
      });
      productCount.textContent = products.length;
    }

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const price = parseFloat(document.getElementById('price').value);
      const stock = parseInt(document.getElementById('stock').value);
      const description = document.getElementById('description').value.trim();

      // Validation
      if (!name || isNaN(price) || price < 0 || isNaN(stock) || stock < 0 || !description) {
        alert('Please fill all fields correctly.');
        return;
      }

      const newProduct = { name, price, stock, description };
      products.push(newProduct);

      // Save to localStorage
      localStorage.setItem('products', JSON.stringify(products));

      updateTable();
      form.reset();
    });

    updateTable();