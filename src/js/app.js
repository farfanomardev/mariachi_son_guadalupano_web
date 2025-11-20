(function (){

    //MANEJO DE SLIDER DE VIDEOS
        const listadoVideos = [
            "cJNPhdcbBv4", 
            "4bWuD8-cuvk", 
            "Kh2Vlkre3cc" , 
            "9c7rLAZunWU", 
            "2y4Q0pXhPZE",
            "sPVUE62GsR8", 
            "gCGfpddlRDE"
        ]
        let reproductor;
        let IndiceVideoActual = 0;
        let actualVideoCorriendo = false;


        window.onPlayerStateChange = function(event) {
            const btnPrev = document.querySelector('#boton-prev');
            const btnNext = document.querySelector('#boton-next');
            const btnPlay = document.querySelector('#boton-play');

            if ( !btnNext || !btnPrev) return;

            switch (event.data) {
                case YT.PlayerState.PLAYING:
                    btnNext.classList.add('opacar');
                    btnPrev.classList.add('opacar');
                    btnPlay.classList.add('opacar');
                    break;

                case YT.PlayerState.PAUSED:
                case YT.PlayerState.ENDED:
                    btnNext.classList.remove('opacar');
                    btnPrev.classList.remove('opacar');
                    btnPlay.classList.remove('opacar');
                    break;
            }
        }

        // YouTube API cargada → crear player
        window.onYouTubeIframeAPIReady = function() {
            reproductor = new YT.Player('reproductor', {
                height: '100%',
                width: '100%',
                videoId: listadoVideos[IndiceVideoActual],
                playerVars: {
                    modestbranding: 1, 
                    rel: 0,
                    controls: 0,
                    fs: 0,
                    iv_load_policy: 3
                },
                events: {
                    'onStateChange': window.onPlayerStateChange
                }
            });
        }


        function loadVideo(indice) {
            if (!reproductor) return;

            // Reiniciar el video cargado
            reproductor.loadVideoById(listadoVideos[indice]);

            if (actualVideoCorriendo) {
                reproductor.playVideo();
            } else {
                reproductor.pauseVideo();
            }
        }

        document.getElementById("boton-next").addEventListener("click", () => {
            const state = reproductor.getPlayerState();
            actualVideoCorriendo = (state === YT.PlayerState.PLAYING);
            IndiceVideoActual = (IndiceVideoActual + 1) % listadoVideos.length;
            loadVideo(IndiceVideoActual);
        });

        document.getElementById("boton-prev").addEventListener("click", () => {
            const state = reproductor.getPlayerState();
            actualVideoCorriendo = (state === YT.PlayerState.PLAYING);
            IndiceVideoActual = (IndiceVideoActual - 1 + listadoVideos.length) % listadoVideos.length;
            loadVideo(IndiceVideoActual);
        });
        document.getElementById('boton-play').addEventListener('click', () =>{
            const state = reproductor.getPlayerState();
            if(state === YT.PlayerState.PLAYING){
                reproductor.pauseVideo();
                actualVideoCorriendo = false;
            }else{
                reproductor.playVideo();
                actualVideoCorriendo = true;
            }
        })

    
    //CONTROL SLIDER REPERTORIO
    const listadoTemas = document.querySelector('.repertorio__listado');
    const flechas = document.querySelector('#flechas');

    listadoTemas.addEventListener('scroll', ()=> {
        if(listadoTemas.scrollLeft > 50){
            flechas.classList.add('ocultar');
        }else{
            flechas.classList.remove('ocultar');
        }
    })
})();