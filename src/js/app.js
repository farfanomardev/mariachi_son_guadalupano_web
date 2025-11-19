(function(){
    document.addEventListener('DOMContentLoaded', e => {
        const botonNext = document.querySelector('#boton-next');
        const botonPrev = document.querySelector('#boton-prev');
        const videos = document.querySelectorAll('.slider__video');
        

        videos.forEach(video => {
            video.addEventListener('click', e=>{
                if(!isRunning(video)){
                    video.play();
                }else{
                    video.pause();
                }
            })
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
        })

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
    })

    

    function isRunning(video){
        return (!video.paused && !video.ended && video.readyState >= 2);
    }
})();