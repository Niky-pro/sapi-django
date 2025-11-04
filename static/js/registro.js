// Obtener referencias a los elementos
        const userTypeSelect = document.getElementById('user_type');
        const disabilityContainer = document.getElementById('disability_fields_container');
        
        // Campos requeridos dentro del contenedor (credencial y tipo de discapacidad)
        const credentialInput = document.getElementById('archive');
        const discTypeSelect = document.getElementById('disc_type');
        
        // La función que maneja la visibilidad
        function toggleDisabilityFields() {
            // Recorre todas las opciones seleccionadas
            const selectedOptions = Array.from(userTypeSelect.selectedOptions).map(option => option.value);
            
            // Verifica si 'Disabled' (Discapacitado) está entre las opciones seleccionadas
            const isDiscapacitadoSelected = selectedOptions.includes('Disabled');

            if (isDiscapacitadoSelected) {
                // Mostrar el contenedor y sus campos
                disabilityContainer.style.display = 'flex';
                // Hacer los campos requeridos
                credentialInput.required = true;
                discTypeSelect.required = true;
            } else {
                // Ocultar el contenedor
                disabilityContainer.style.display = 'none';
                // Remover el atributo 'required' para permitir el envío del formulario
                credentialInput.required = false;
                discTypeSelect.required = false;
            }
        }

        // 1. Asignar el evento 'change' al select para que la función se ejecute cuando cambie la selección
        userTypeSelect.addEventListener('change', toggleDisabilityFields);

        // 2. Ejecutar la función una vez al cargar la página (por si hay opciones preseleccionadas)
        toggleDisabilityFields();