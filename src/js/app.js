(function(){
    document.addEventListener('DOMContentLoaded', e => {
        const botonNext = document.querySelector('#boton-next');
        const botonPrev = document.querySelector('#boton-prev');
        const botonPlay = document.querySelector('#boton-play');
        const videos = document.querySelectorAll('.slider__video');
        let contador = null;

        videos.forEach(video => {
            video.addEventListener('click', e=>{
                if(!isRunning(video)){
                    video.play();
                    ocultarControles();
                }else{
                    video.pause();
                    mostrarControles();
                }
            });
            video.addEventListener('mousemove', e=>{
                mostrarControles();
            });
        });

        botonNext.addEventListener('click', e => {
            const videoActual = actualVideo();
            const videoNuevo = siguienteVideo();
            cambiarVideo(videoActual, videoNuevo);
        });
        
        botonPrev.addEventListener('click', e => {
            const videoActual = actualVideo();
            const videoNuevo = anteriorVideo();

            cambiarVideo(videoActual, videoNuevo);
        });

        botonPlay.addEventListener('click', e =>{
            const videoActual = actualVideo();
            if(isRunning(videoActual)){
                videoActual.pause();
            }else{
                videoActual.play();
                ocultarControles();
            }
        });

        function actualVideo(){
            let  videoActual = null;
            videos.forEach(video => {
                if(!video.classList.contains('slider__video--invisible')){
                    videoActual = video;
                }
            });
            return videoActual;
        }

        function cambiarVideo(videoActual, videoNuevo){
            if(videoNuevo){
                if(isRunning(videoActual)){
                    videoActual.pause();
                    videoActual.classList.add('slider__video--invisible');
                    videoNuevo.classList.remove('slider__video--invisible');
                    videoNuevo.load();
                    videoNuevo.play();
                }else{
                    videoActual.pause();
                    videoActual.classList.add('slider__video--invisible');
                    videoNuevo.load();
                    videoNuevo.classList.remove('slider__video--invisible');
                }
            }
        }

        function anteriorVideo(){
            let anteriorVideo = null;
            let retorno = null;
            let encontrado = false;

            videos.forEach(video => {
                if(!encontrado){
                    if(!video.classList.contains('slider__video--invisible')){
                        retorno = anteriorVideo;
                        encontrado = true;
                    }else{
                        anteriorVideo = video;
                    }
                }
            });
            return retorno;
        }

        function siguienteVideo(){
            let actual = false;
            let encontrado = false;
            let siguienteVideo = null;
            
            videos.forEach(video => {
                if(!encontrado){
                    if(actual){
                        siguienteVideo = video;
                        encontrado = true;
                    }else if(!video.classList.contains('slider__video--invisible')){
                        actual = true;
                    }
                }
            })
            return siguienteVideo;
        }

        function mostrarControles(){
            if(contador){
                clearTimeout(contador);
            }
            botonNext.classList.remove('quitar');
            botonPlay.classList.remove('quitar');
            botonPrev.classList.remove('quitar');
            botonNext.classList.remove('ocultar');
            botonPlay.classList.remove('ocultar');
            botonPrev.classList.remove('ocultar');
            if(isRunning(actualVideo())){
                contador = setTimeout(() => {
                    ocultarControles();
                }, 3000);
            }
            
        }

        function ocultarControles(){
            botonNext.classList.add('ocultar');
            botonPlay.classList.add('ocultar');
            botonPrev.classList.add('ocultar');
            setTimeout(() => {
                botonNext.classList.add('quitar');
                botonPlay.classList.add('quitar');
                botonPrev.classList.add('quitar');
            }, 600);
        }
    })

    

    function isRunning(video){
        return (!video.paused && !video.ended && video.readyState >= 2);
    }
})();