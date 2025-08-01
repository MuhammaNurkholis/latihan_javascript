let allProducts = [];
let selectedImageBase64 = '';


function inputdata(imageSource = '') {
    
    const newProduct =  { 
        id: document.getElementById('productId').value ? parseInt(document.getElementById('productId').value) : generateNewId(), // Gunakan ID dari input atau buat baru
        nama_produk: document.getElementById('productName').value, 
        kategori: document.getElementById('productCategory').value,
        harga: parseFloat(document.getElementById('productPrice').value), 
        stok: parseInt(document.getElementById('productStock').value),     
        deskripsi: document.getElementById('productDescription').value,
        gambar_produk: imageSource,
        
    };

    // Validasi sederhana
    if (!newProduct.nama_produk || !newProduct.kategori || isNaN(newProduct.harga) || isNaN(newProduct.stok) || !newProduct.deskripsi) {
        alert("Mohon lengkapi semua data produk yang wajib diisi!");
        return;
    }

    const existingProductIndex = allProducts.findIndex(p => p.id === newProduct.id);

    if (existingProductIndex !== -1) {
        // Jika produk sudah ada, update datanya
        allProducts[existingProductIndex] = newProduct;
        alert('Produk berhasil diperbarui!');
    } else {
        // Jika produk belum ada, tambahkan sebagai produk baru
        allProducts.push(newProduct);
        alert('Produk baru berhasil ditambahkan!');
    }

    console.log("Data allProducts terbaru:", allProducts);

    showlistproduk();


    
}

// Fungsi bantu untuk membuat ID baru (jika Anda tidak menggunakan ID dari database/server)
function generateNewId() {
    if (allProducts.length === 0) {
        return 1;
    }
    // Dapatkan ID terbesar yang sudah ada, lalu tambahkan 1
    const maxId = Math.max(...allProducts.map(p => p.id));
    return maxId + 1;
}

function resetForm() {
    // Reset input teks/angka
    const productIdInput = document.getElementById('productId');
    if (productIdInput) productIdInput.value = '';

    const productNameInput = document.getElementById('productName');
    if (productNameInput) productNameInput.value = '';

    const productCategoryInput = document.getElementById('productCategory');
    if (productCategoryInput) productCategoryInput.value = '';

    const productPriceInput = document.getElementById('productPrice');
    if (productPriceInput) productPriceInput.value = '';

    const productStockInput = document.getElementById('productStock');
    if (productStockInput) productStockInput.value = '';

    const productDescriptionInput = document.getElementById('productDescription');
    if (productDescriptionInput) productDescriptionInput.value = '';

    // Reset input file gambar
    const productImageFile = document.getElementById('productImageFile');
    if (productImageFile) {
        productImageFile.value = ''; // Reset input file
    } else {
        console.warn("Elemen dengan ID 'productImageFile' tidak ditemukan saat mereset form.");
    }

    // Reset pratinjau gambar
    selectedImageBase64 = ''; // Reset variabel global
    const productImageDisplay = document.getElementById('productImageDisplay');
    if (productImageDisplay) {
        productImageDisplay.src = '';
        productImageDisplay.style.display = 'none';
    } else {
        console.warn("Elemen dengan ID 'productImageDisplay' tidak ditemukan saat mereset form.");
    }

    // Reset teks tombol submit (PERBAIKAN ERROR TypeError)
    const submitButton = document.querySelector('#productForm button[type="submit"]');
    if (submitButton) { 
        submitButton.textContent = 'Tambah Produk';
    } else {
        console.warn("Tombol submit dengan ID '#productForm button[type=\"submit\"]' tidak ditemukan saat mereset form.");
    }
}
// // Fungsi bantu untuk mereset form
// function resetForm() {
//     document.getElementById('productId').value = ''; 
//     document.getElementById('productName').value = '';
//     document.getElementById('productCategory').value = '';
//     document.getElementById('productPrice').value = '';
//     document.getElementById('productStock').value = '';
//     document.getElementById('productDescription').value = '';

//     const productImageFileInput = document.getElementById('productImageFile');
//     if (productImageFileInput) { 
//         productImageFileInput.value = ''; 
//     } else {
//         console.warn("Elemen dengan ID 'productImageFile' tidak ditemukan saat mereset form.");
//     }

//     const productImageUrlInput = document.getElementById('productImageUrl');
//     if (productImageUrlInput) {
//         productImageUrlInput.value = '';
//     } else {
//         console.warn("Elemen dengan ID 'productImageUrl' tidak ditemukan saat mereset form.");
//     }

//     selectedImageBase64 = '';
//     const productImageDisplay = document.getElementById('productImageDisplay');
//     if (productImageDisplay) {
//         productImageDisplay.src = '';
//         productImageDisplay.style.display = 'none';
//     } else {
//         console.warn("Elemen dengan ID 'productImageDisplay' tidak ditemukan saat mereset form.");
//     }

//     const submitButton = document.querySelector('#productForm button[type="submit"]');
//     if (submitButton) {
//         submitButton.textContent = 'Tambah Produk';
//     } else {
//         console.warn("Tombol submit dengan ID '#productForm button[type=\"submit\"]' tidak ditemukan saat mereset form.");
//     }
// }


function showlistproduk() {
    const tableBody = document.querySelector('#productListTable tbody');
    tableBody.innerHTML = ''; 

    // Periksa apakah allProducts adalah array dan ada isinya
    if (!Array.isArray(allProducts) || allProducts.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align:center;">Belum ada produk ditambahkan.</td></tr>';
        return; 
    }

    allProducts.forEach((product, index) => { 
        const row = document.createElement('tr');

        const imageCell = document.createElement('td');
        const productImage = document.createElement('img');

        productImage.src = product.gambar_produk || '';

        // style image di table 
        productImage.style.width = '50px'; 
        productImage.style.height = '50px'; 
        productImage.style.objectFit = 'cover'; 
        productImage.style.borderRadius = '4px';

        imageCell.appendChild(productImage);
        row.appendChild(imageCell);

        const idCell = document.createElement('td');
        idCell.textContent = product.id;
        row.appendChild(idCell);

        const nameCell = document.createElement('td');
        nameCell.textContent = product.nama_produk; 
        row.appendChild(nameCell);

        const kategoriCell = document.createElement('td');
        kategoriCell.textContent = product.kategori;
        row.appendChild(kategoriCell);

        const hargaCell = document.createElement('td');
        hargaCell.textContent = formatCurrency(product.harga); 
        row.appendChild(hargaCell);

        const stokCell = document.createElement('td');
        stokCell.textContent = product.stok;
        row.appendChild(stokCell);

        const deskripsicell = document.createElement('td');
        deskripsicell.textContent = product.deskripsi;
        row.appendChild(deskripsicell);

        const actionCell = document.createElement('td');

        // button edit
        const editButton = document.createElement('button');
        editButton.classList.add('action-button', 'edit-btn'); 
        const editIcon = document.createElement('i');
        editIcon.classList.add('fas', 'fa-edit'); 
        editButton.appendChild(editIcon);
        
        editButton.onclick = function() {
            editProduct(index);
        };
        actionCell.appendChild(editButton);

        // button delete
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('action-button', 'delete-btn'); 
        
        const deleteIcon = document.createElement('i');
        deleteIcon.classList.add('fas', 'fa-trash-alt'); 
        deleteButton.appendChild(deleteIcon); 
        deleteButton.onclick = function() {
            deleteProduct(index); 
        };
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });
}

// Fungsi untuk format harga
function formatCurrency(amount) {
    if (typeof amount !== 'number' || isNaN(amount)) {
        return 'N/A'; // Atau string default lainnya
    }
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}


function deleteProduct(index) { 
    if (confirm("Apakah Anda yakin ingin menghapus produk ini?")) { 
        
        allProducts.splice(index, 1);
        
        
        showlistproduk(); 

        resetForm();

        console.log("Produk berhasil dihapus. Data terbaru:", allProducts);
    }
}


function editProduct(index) {
    const productToEdit = allProducts[index];

    // Mengisi input form dengan data produk
    const productIdInput = document.getElementById('productId');
    if (productIdInput) productIdInput.value = productToEdit.id;

    const productNameInput = document.getElementById('productName');
    if (productNameInput) productNameInput.value = productToEdit.nama_produk;

    const productCategoryInput = document.getElementById('productCategory');
    if (productCategoryInput) productCategoryInput.value = productToEdit.kategori;

    const productPriceInput = document.getElementById('productPrice');
    if (productPriceInput) productPriceInput.value = productToEdit.harga;

    const productStockInput = document.getElementById('productStock');
    if (productStockInput) productStockInput.value = productToEdit.stok;

    const productDescriptionInput = document.getElementById('productDescription');
    if (productDescriptionInput) productDescriptionInput.value = productToEdit.deskripsi;

    // --- Penanganan Input Gambar ---
    const productImageFileInput = document.getElementById('productImageFile');
    const productImageUrlInput = document.getElementById('productImageUrl'); // Pastikan Anda memiliki elemen ini di HTML
    const productImageDisplay = document.getElementById('productImageDisplay');

    // Selalu kosongkan input file saat edit, karena value-nya tidak bisa diatur programatis
    if (productImageFileInput) {
        productImageFileInput.value = '';
    }

    // Mengisi input URL manual atau mengosongkannya
    if (productImageUrlInput) {
        // Jika gambar_produk adalah Base64, kosongkan input URL
        if (productToEdit.gambar_produk && productToEdit.gambar_produk.startsWith('data:image/')) {
            productImageUrlInput.value = '';
        } else {
            // Jika gambar_produk adalah URL, isi input URL
            productImageUrlInput.value = productToEdit.gambar_produk || '';
        }
    }

    // Menampilkan pratinjau gambar yang sudah ada
    if (productImageDisplay) {
        if (productToEdit.gambar_produk) {
            productImageDisplay.src = productToEdit.gambar_produk; // Tampilkan gambar Base64 atau URL
            productImageDisplay.style.display = 'block';
            // Penting: Update variabel global selectedImageBase64 (jika Anda masih menggunakannya)
            // Ini akan memastikan bahwa gambar yang ada tetap digunakan jika pengguna submit tanpa mengubah gambar
            if (typeof selectedImageBase64 !== 'undefined') { // Cek apakah variabel ini ada
                selectedImageBase64 = productToEdit.gambar_produk;
            }
        } else {
            productImageDisplay.src = '';
            productImageDisplay.style.display = 'none';
            if (typeof selectedImageBase64 !== 'undefined') { // Cek apakah variabel ini ada
                selectedImageBase64 = '';
            }
        }
    }


    // Ubah teks tombol submit menjadi "Update Produk"
    const submitButton = document.querySelector('#productForm button[type="submit"]');
    if (submitButton) { // Pastikan tombol ditemukan sebelum mengubah textContent
        submitButton.textContent = 'Update Produk';
    } else {
        console.warn("Tombol submit dengan ID '#productForm button[type=\"submit\"]' tidak ditemukan saat mengedit form.");
    }

    // Opsional: Scroll ke form agar pengguna langsung melihatnya
    const productFormElement = document.getElementById('productForm');
    if (productFormElement) {
        productFormElement.scrollIntoView({ behavior: 'smooth' });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    showlistproduk();

    const productForm = document.getElementById('productForm');
    const productImageFileInput = document.getElementById('productImageFile');
    const productImageUrlInput = document.getElementById('productImageUrl'); // PENTING: Pastikan ini ada di HTML Anda
    const productImageDisplay = document.getElementById('productImageDisplay');

    if (productForm) {
        productForm.addEventListener('submit', function(event) {
            event.preventDefault();

            let finalImageSource = ''; // Variabel untuk menyimpan sumber gambar akhir

            // PRIORITAS 1: Jika ada file yang diunggah
            if (productImageFileInput && productImageFileInput.files && productImageFileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    finalImageSource = e.target.result; // Ini adalah Base64
                    inputdata(finalImageSource);
                    resetForm(); // Panggil resetForm di sini setelah data disimpan
                };
                reader.readAsDataURL(productImageFileInput.files[0]);
            }
            // PRIORITAS 2: Jika ada URL gambar manual
            else if (productImageUrlInput && productImageUrlInput.value.trim() !== '') {
                finalImageSource = productImageUrlInput.value.trim();
                inputdata(finalImageSource);
                resetForm(); // Panggil resetForm di sini setelah data disimpan
            }
            // PRIORITAS 3: Tidak ada input gambar baru, pertahankan gambar yang sudah ada (saat edit)
            else {
                const currentProductId = document.getElementById('productId').value;
                if (currentProductId) { // Cek apakah sedang mode edit
                    const existingProduct = allProducts.find(p => p.id === parseInt(currentProductId));
                    if (existingProduct) {
                        finalImageSource = existingProduct.gambar_produk; // Pertahankan gambar yang sudah ada
                    }
                }
                // Jika tidak ada input gambar baru dan bukan mode edit, finalImageSource akan tetap kosong
                inputdata(finalImageSource);
                resetForm(); // Panggil resetForm di sini setelah data disimpan
            }
        });
    } else {
        console.error("Form dengan ID 'productForm' tidak ditemukan!");
    }

    // ... (Event listeners untuk pratinjau gambar di bawahnya) ...
    if (productImageFileInput && productImageDisplay) {
        productImageFileInput.addEventListener('change', function() {
            if (productImageUrlInput) productImageUrlInput.value = '';
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    productImageDisplay.src = e.target.result;
                    productImageDisplay.style.display = 'block';
                };
                reader.readAsDataURL(this.files[0]);
            } else {
                productImageDisplay.src = '';
                productImageDisplay.style.display = 'none';
            }
        });
    }

    if (productImageUrlInput && productImageDisplay) {
        productImageUrlInput.addEventListener('input', function() {
            if (productImageFileInput) productImageFileInput.value = '';
            const imgUrl = this.value.trim();
            if (imgUrl) {
                productImageDisplay.src = imgUrl;
                productImageDisplay.style.display = 'block';
            } else {
                productImageDisplay.src = '';
                productImageDisplay.style.display = 'none';
            }
        });
    }
});

