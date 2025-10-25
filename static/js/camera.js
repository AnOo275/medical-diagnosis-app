// دالة لبدء الكاميرا
function startCamera(videoElementId, cameraSectionId, previewSectionId) {
    const video = document.getElementById(videoElementId);
    const cameraSection = document.getElementById(cameraSectionId);
    const previewSection = document.getElementById(previewSectionId);

    // إخفاء قسم المعاينة
    if (previewSection) {
        previewSection.style.display = 'none';
    }

    // إظهار قسم الكاميرا
    cameraSection.style.display = 'block';

    // طلب الوصول إلى الكاميرا
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(function (stream) {
            video.srcObject = stream;
            video.play();
        })
        .catch(function (err) {
            console.error("Error accessing camera: ", err);
            alert('تعذر الوصول إلى الكاميرا. يرجى التحقق من الأذونات.');
        });
}

// دالة لإيقاف الكاميرا
function stopCamera(videoElementId) {
    const video = document.getElementById(videoElementId);
    if (video.srcObject) {
        const tracks = video.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        video.srcObject = null;
    }
}

// دالة لالتقاط صورة من الكاميرا
function captureImage(videoElementId, previewElementId) {
    const video = document.getElementById(videoElementId);
    const preview = document.getElementById(previewElementId);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    preview.src = canvas.toDataURL('image/png');

    // إيقاف الكاميرا بعد الالتقاط
    stopCamera(videoElementId);
}