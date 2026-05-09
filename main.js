document.addEventListener('DOMContentLoaded', () => {
    const startAnalysisButton = document.getElementById('start-analysis');
    const youtubeUrlInput = document.getElementById('youtube-url');
    const outputLog = document.getElementById('output-log');
    const videoContainer = document.getElementById('video-container');
    const chatContainer = document.getElementById('chat-container');

    startAnalysisButton.addEventListener('click', () => {
        const url = youtubeUrlInput.value.trim();
        if (url) {
            const videoId = getYouTubeVideoId(url);
            if (videoId) {
                outputLog.textContent = `Loading video and chat for ID: ${videoId}`;
                embedYouTube(videoId);
            } else {
                outputLog.textContent = 'Invalid YouTube URL. Please enter a valid video URL.';
            }
        } else {
            outputLog.textContent = 'Please enter a YouTube URL.';
        }
    });

    function getYouTubeVideoId(url) {
        const regex = /(?:youtube\.com\/(?:[^\/\n\s]+\/\S*\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/; 
        const match = url.match(regex);
        return match ? match[1] : null;
    }

    function embedYouTube(videoId) {
        // Embed Video
        videoContainer.innerHTML = `
            <iframe 
                src="https://www.youtube.com/embed/${videoId}?autoplay=1"
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
            </iframe>`;

        // Embed Chat
        const domain = window.location.hostname;
        chatContainer.innerHTML = `
            <iframe 
                src="https://www.youtube.com/live_chat?v=${videoId}&embed_domain=${domain}"
                frameborder="0">
            </iframe>`;
    }
});
