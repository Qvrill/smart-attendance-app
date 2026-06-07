
const photoInput = document.getElementById('photo-input');
const photoPreview = document.getElementById('photo-preview');
const previewIcon = photoPreview.querySelector('.placeholder-icon');

photoInput.addEventListener('change', function(event) {
  
    const file = event.target.files[0];

   
    if (file) {
      
        const reader = new FileReader();

        reader.onload = function(e) {

            photoPreview.style.backgroundImage = `url(${e.target.result})`;
          
            if (previewIcon) {
                previewIcon.style.display = 'none';
            }
        };

        reader.readAsDataURL(file);
    }
});