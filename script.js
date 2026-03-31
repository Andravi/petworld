const productsData = {
  alimentacao: [
    {
      id: 1,
      name: "Ração Super Premium para Cães",
      price: "R$ 89,90",
      description:
        "Grãos selecionados, fonte natural de ômega 3 e 6, para pelagem brilhante e saúde intestinal. Sem corantes artificiais. Embalagem 3kg.",
      image: "https://cdn.awsli.com.br/2500x2500/1226/1226108/produto/173178051/c998ad2866.jpg",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 2,
      name: "Raçao Úmida Sabor Carne",
      price: "R$ 12,90",
      description:
        "Alimento úmido para cães adultos, alto teor de proteína, palatabilidade irresistível. Ideal para complementar a dieta. Sachê 85g.",
      image: "https://www.petlove.com.br/images/products/286681/product/TRATADAS_0001_7896029022245_0_Hero.jpg?1771133922",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 3,
      name: "Petisco Natural Frango",
      price: "R$ 24,90",
      description:
        "Petisco 100% natural, desidratado, rico em proteínas, sem conservantes. Perfeito para treinamento e recompensa. 100g.",
      image: "https://cdn.sistemawbuy.com.br/arquivos/1a8b7f1191c924ac6d417390c492ff23/produtos/6533cea0273d1/peito-de-frango-galinha-desidratado-petisco-natural-roer-cachorro-ca-o-ca-es-cachorro-100-natural-petisco-para-6789654352016.jpg",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 4,
      name: "Ração para Gatos Castrados",
      price: "R$ 74,90",
      description:
        "Fórmula balanceada para controle de peso e saúde urinária. Com taurina e fibras naturais. 1,5kg.",
      image: "https://adimax.com.br/wp-content/uploads/2023/06/177_ORIGENS_GATOS_CASTRADOS_SABOR_FRANGO_FRENTE.png",
      contact: "https://instagram.com/PetWorld.pet",
    },
  ],
  brinquedos: [
    {
      id: 5,
      name: "Corda Resistente para Cães",
      price: "R$ 29,90",
      description:
        "Brinquedo de corda entrelaçada, ajuda na limpeza dos dentes e fortalece a mastigação. Diversão garantida. Tamanho M.",
      image: "https://m.media-amazon.com/images/I/61BMzMgIMGL._AC_UF1000,1000_QL80_.jpg",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 6,
      name: "Bolinha Sonora",
      price: "R$ 15,90",
      description:
        "Bola de borracha natural com apito interno, estimula os sentidos e incentiva exercícios físicos. Resistente a mordidas.",
      image: "https://images.petz.com.br/fotos/1700754834076.jpg",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 7,
      name: "Mordedor de Nylon",
      price: "R$ 32,90",
      description:
        "Mordedor em formato de osso, alivia estresse e fortalece a mandíbula. Atóxico e durável. Sabor frango.",
      image: "https://static.petnautasloja.com.br/public/nunesagropecuaria/imagens/produtos/brinquedo-mordedor-nylon-osso-torto-bom-amigo-63adcd92b1cde.jpg",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 8,
      name: "Varinha com Penas (Gatos)",
      price: "R$ 19,90",
      description:
        "Brinquedo interativo com penas naturais e sino, estimula instinto caçador e exercício. Haste flexível.",
      image: "https://images.tcdn.com.br/img/img_prod/808976/brinquedo_cat_toy_varinha_com_penacho_e_haste_para_gatos_american_pets_1695_2_0a8e52677c08e953b2aed8a88a93e3f4.png",
      contact: "https://instagram.com/PetWorld.pet",
    },
  ],
  higiene: [
    {
      id: 9,
      name: "Shampoo Antipulgas",
      price: "R$ 42,90",
      description:
        "Shampoo medicinal com carrapaticida natural, elimina pulgas e carrapatos, pele macia e perfumada. 250ml.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf8wQnzDNn7R3cNDDK1lxRqEzwlgPRI_xMiQ&s",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 10,
      name: "Escova Dental Pet",
      price: "R$ 27,90",
      description:
        "Kit escova com pasta sabor frango, previne tártaro e mau hálito. Uso diário recomendado.",
      image: "https://images.tcdn.com.br/img/img_prod/1134817/escova_dental_descartavel_p_pets_cores_sortidas_napi_3056_1_985260dcffacb79bfd52528889cf85f8.jpeg",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 11,
      name: "Tapete Higiênico Descartável",
      price: "R$ 49,90",
      description:
        "Tapete superabsorvente, 5 camadas, neutraliza odores. Ideal para adestramento e proteção do piso. Pacote 30un.",
      image: "https://images.tcdn.com.br/img/img_prod/573283/tapete_higienico_para_caes_sanol_dog_30_unidades_457_1_20251002182418.jpg",
      contact: "https://instagram.com/PetWorld.pet",
    },
    {
      id: 12,
      name: "Corte de Unhas Profissional",
      price: "R$ 34,90",
      description:
        "Cortador de unhas com trava de segurança, lâmina em aço inoxidável, prático e seguro. Para cães e gatos.",
      image: "https://m.media-amazon.com/images/I/711HaQKkC-L._AC_UF1000,1000_QL80_.jpg",
      contact: "https://instagram.com/PetWorld.pet",
    },
  ],
};

function renderProducts() {
  for (const [category, products] of Object.entries(productsData)) {
    const container = document.getElementById(category);
    if (container) {
      container.innerHTML = "";
      products.forEach((product) => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.setAttribute("data-product-id", product.id);
        productCard.innerHTML = `
                        <img src="${product.image}" alt="${product.name}" class="product-img">
                        <h3>${product.name}</h3>
                        <p class="price">${product.price}</p>
                        <button class="details-btn" data-id="${product.id}">Ver Detalhes</button>
                    `;
        container.appendChild(productCard);
      });
    }
  }
}


renderProducts();

const navLinks = document.querySelectorAll(".nav-link");
const sections = {
  sobre: document.getElementById("sobre"),
  produtos: document.getElementById("produtos"),
  comunicacao: document.getElementById("comunicacao"),
  faq: document.getElementById("faq"),
};

function scrollToSection(sectionId) {
  const section = sections[sectionId];
  if (section) {
    const offset = 90;
    const elementPosition =
      section.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({
      top: elementPosition - offset,
      behavior: "smooth",
    });
  }
}

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    const section = this.getAttribute("data-section");
    scrollToSection(section);
  });
});

const categoryBtns = document.querySelectorAll(".cat-btn");
const categoryGrids = document.querySelectorAll(".category-grid");

function switchCategory(categoryId) {
  categoryGrids.forEach((grid) => {
    grid.classList.remove("active-cat");
  });
  const activeGrid = document.getElementById(categoryId);
  if (activeGrid) activeGrid.classList.add("active-cat");

  categoryBtns.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-cat") === categoryId) {
      btn.classList.add("active");
    }
  });
}

categoryBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    const catId = this.getAttribute("data-cat");
    switchCategory(catId);
  });
});

const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalContactBtn = document.getElementById("modalContactBtn");
const closeModalSpan = document.querySelector(".close-modal");

function findProductById(productId) {
  for (const category of Object.values(productsData)) {
    const found = category.find((p) => p.id === productId);
    if (found) return found;
  }
  return null;
}

function openModal(product) {
    const modal = document.getElementById('productModal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <span class="close-modal">&times;</span>
        <img src="${product.image}" alt="${product.name}" class="modal-product-image">
        <div class="modal-info">
            <h3 class="modal-title">${product.name}</h3>
            <div class="modal-price">${product.price}</div>
            <p class="modal-description">${product.description}</p>
            <a href="${product.contact}" class="modal-contact-btn" target="_blank">Entrar em Contato com um vendedor</a>
        </div>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    const closeBtn = modalContent.querySelector('.close-modal');
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function closeModalFunc() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("details-btn")) {
    const productId = parseInt(e.target.getAttribute("data-id"));
    const product = findProductById(productId);
    if (product) {
      openModal(product);
    }
  }
});

if (closeModalSpan) {
  closeModalSpan.addEventListener("click", closeModalFunc);
}

window.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModalFunc();
  }
});

const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  questionBtn.addEventListener("click", () => {
    const isActive = item.classList.contains("active");
    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("active");
    });
    if (!isActive) {
      item.classList.add("active");
    }
  });
});

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    if (
      nameInput &&
      emailInput &&
      nameInput.value.trim() !== "" &&
      emailInput.value.trim() !== ""
    ) {
      formFeedback.textContent =
        "🐾 Mensagem enviada! Em breve nossa equipe entrará em contato. 🐾";
      formFeedback.style.color = "#FF8C00";
      contactForm.reset();
      setTimeout(() => {
        formFeedback.textContent = "";
      }, 4000);
    } else {
      formFeedback.textContent = "Por favor, preencha nome e e-mail.";
      formFeedback.style.color = "#e67e22";
      setTimeout(() => {
        formFeedback.textContent = "";
      }, 3000);
    }
  });
}
