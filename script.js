// ================================
// MENU RESPONSIVO
// ================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu ao clicar no hamburger
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.style.opacity = navMenu.classList.contains('active') ? '0.7' : '1';
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.style.opacity = '1';
    });
});

// Fechar menu ao clicar fora dele
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.style.opacity = '1';
    }
});

// ================================
// NAVBAR ATIVO AO SCROLL
// ================================

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.07)';
    }

    // Adicionar classe active ao link correspondente
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
});

// ================================
// ANIMAÇÕES AO SCROLL
// ================================

const animateOnScroll = () => {
    const elements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
};

document.addEventListener('DOMContentLoaded', animateOnScroll);

// ================================
// FORMULÁRIO DE CONSULTA
// ================================

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modalConsulta");
  const btn = document.getElementById("openModal");
  const close = document.querySelector(".close");
  const form = document.getElementById("consultationFormFirst");
  const button = form.querySelector("button");

  // Abrir modal
  btn.addEventListener("click", () => {
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  });

  // Fechar no X
  close.addEventListener("click", () => {
    fecharModal();
  });

  // Fechar clicando fora do conteúdo
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      fecharModal();
    }
  });

  function fecharModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  // Envio do formulário
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    button.disabled = true;
    button.textContent = "Enviando...";

    const data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      serviceType: form.serviceType.value,
      description: form.description.value,
    };

    try {
      const response = await fetch(
        "https://advocacia-backend-7a5j.onrender.com/consultations",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) throw new Error("Erro no backend");

      const phoneCompany = "98985754673";

      const message = `Nova solicitação de consulta

Nome: ${data.name}
Email: ${data.email}
Telefone: ${data.phone}
Serviço: ${data.serviceType}
Descrição: ${data.description}`;

      window.open(
        `https://wa.me/${phoneCompany}?text=${encodeURIComponent(message)}`,
        "_blank"
      );

      form.reset();
      fecharModal();

    } catch (error) {
      alert("Ocorreu um erro ao enviar a consulta. Tente novamente.");
      console.error(error);
    } finally {
      button.disabled = false;
      button.textContent = "Enviar Mensagem";
    }
  });
});


// ================================
// NOTIFICAÇÕES
// ================================

const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#2c5aa0'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 0.4s ease-out;
        font-weight: 600;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Remover notificação após 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 5000);
};

// Adicionar animação de slide
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// ================================
// SCROLL SUAVE
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const element = document.querySelector(href);
            const offsetTop = element.offsetTop - 70;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// COUNTER ANIMADO
// ================================

const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const runCount = (element) => {
        const target = element.textContent;
        const isNumber = /^\d+/.test(target);
        
        if (!isNumber) return;

        const count = parseInt(target.match(/\d+/)[0]);
        let current = 0;
        const increment = count / speed;

        const timer = setInterval(() => {
            current += increment;
            if (current >= count) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                const displayValue = Math.floor(current);
                element.textContent = target.replace(/\d+/, displayValue);
            }
        }, 10);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                runCount(entry.target);
                entry.target.dataset.counted = 'true';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });
};

document.addEventListener('DOMContentLoaded', animateCounters);

// ================================
// RIPPLE EFFECT
// ================================

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple-animation 0.6s ease-out;
        `;

        if (this.style.position === '' || this.style.position === 'static') {
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
        }

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

if (!document.getElementById('ripple-style')) {
    const rippleStyle = document.createElement('style');
    rippleStyle.id = 'ripple-style';
    rippleStyle.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
}

// ================================
// LAZY LOADING DE IMAGENS
// ================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================================
// MODO ESCURO (OPCIONAL)
// ================================

const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

if (prefersDarkScheme.matches) {
    document.documentElement.style.setProperty('--light-bg', '#1e1e1e');
    document.documentElement.style.setProperty('--white', '#0d0d0d');
}

// ================================
// INICIALIZAÇÃO
// ================================

console.log('Site de Advocacia Previdenciária carregado com sucesso!');
