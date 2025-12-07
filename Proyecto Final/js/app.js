document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidad del Menú Hamburguesa (Mobile)
    const hamburguer = document.querySelector('.menu_hamburguer');
    const menuLinks = document.querySelector('.menu_links');

    if (hamburguer && menuLinks) {
        hamburguer.addEventListener('click', () => {
            // Alternar la clase para mostrar/ocultar el menú (maneja el deslizamiento lateral)
            menuLinks.classList.toggle('menu_links--show');
        });
    }

    // 2. Funcionalidad del Submenú (Oferta Educativa) en Mobile
    // Selecciona el ítem que contiene el submenú (el <li> con la clase .menu_item--show)
    const dropdownItems = document.querySelectorAll('.menu_item--show');

    dropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Verificar si estamos en modo móvil (o el ancho definido en el CSS)
            if (window.innerWidth <= 768) {
                // Prevenir la navegación del enlace principal
                e.preventDefault(); 
                
                const nesting = item.querySelector('.menu_nesting');
                if (nesting) {
                    // Alternar la clase que activa la apertura VERTICAL del submenú en CSS
                    item.classList.toggle('menu_item--active'); 
                }
            }
        });
    });

    // 3. Cerrar el menú principal al hacer click en un enlace del submenú (solo en mobile)
    const insideLinks = document.querySelectorAll('.menu_link--inside');

    insideLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                // Cerrar el menú principal (oculta el sidebar)
                menuLinks.classList.remove('menu_links--show');
                
                // Cerrar el submenú si está abierto
                const activeItem = document.querySelector('.menu_item--active');
                if (activeItem) {
                    activeItem.classList.remove('menu_item--active');
                }
            }
        });
    });

    // 4. Cierre del menú al cambiar el tamaño (si pasamos de móvil a escritorio)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
             // Asegurarse de que el menú móvil se oculte si pasamos a escritorio
            if (menuLinks) {
                menuLinks.classList.remove('menu_links--show');
            }
             // Asegurarse de que el submenú móvil se cierre
            const activeItem = document.querySelector('.menu_item--active');
            if (activeItem) {
                activeItem.classList.remove('menu_item--active');
            }
        }
    });
});

// 5. Funcionalidad de Alternancia entre Login y Crear Cuenta
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');
    const formWrapper = document.querySelector('.form-wrapper');

    // Función para alternar formularios
    const toggleForm = (showForm, hideForm) => {
        // 1. Ocultar el formulario actual
        hideForm.classList.remove('active');
        
        // 2. Mostrar el nuevo formulario
        showForm.classList.add('active');

        // 3. Ajustar dinámicamente la altura del contenedor principal
        // ESTA LÍNEA ES CLAVE: TOMA LA ALTURA DEL FORMULARIO VISIBLE Y LA APLICA AL WRAPPER
        formWrapper.style.height = `${showForm.offsetHeight}px`;
    }

    if (showRegisterBtn && registerForm && loginForm) {
        // Alternar a Crear Cuenta
        showRegisterBtn.addEventListener('click', () => {
            toggleForm(registerForm, loginForm);
        });
    }

    if (showLoginBtn && registerForm && loginForm) {
        // Alternar a Iniciar Sesión
        showLoginBtn.addEventListener('click', () => {
            toggleForm(loginForm, registerForm);
        });
    }

    // Inicializar la altura del wrapper al cargar
    if (loginForm && formWrapper) {
         // Esta línea asegura que la altura se toma dinámicamente al inicio
         formWrapper.style.height = `${loginForm.offsetHeight}px`;
    }