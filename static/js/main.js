// دالة لعرض نتائج التنبؤ
function displayPredictionResults(data, modelType) {
    console.log('📊 Received data:', data); // للتصحيح

    if (!data.success) {
        showError(data.error);
        return;
    }

    const diagnosis = data.diagnosis;
    const allPredictions = data.all_predictions;
    const recommendations = data.recommendations;

    // عرض التشخيص الرئيسي
    const diagnosisElement = document.getElementById(`${modelType}Diagnosis`);
    if (diagnosisElement) {
        diagnosisElement.textContent = `التشخيص: ${diagnosis.arabic}`;
    }

    // عرض مستوى الثقة
    const confidencePercent = (diagnosis.confidence * 100).toFixed(2);
    const confidenceBar = document.getElementById(`${modelType}ConfidenceBar`);
    const confidenceText = document.getElementById(`${modelType}ConfidenceText`);

    if (confidenceBar) {
        confidenceBar.style.width = `${confidencePercent}%`;
        confidenceBar.textContent = `${confidencePercent}%`;
        confidenceBar.className = `progress-bar bg-${diagnosis.confidence_color}`;
    }

    if (confidenceText) {
        confidenceText.textContent = `مستوى الثقة: ${confidencePercent}% (${diagnosis.confidence_level})`;
    }

    // عرض النتائج التفصيلية
    const detailedResults = document.getElementById(`${modelType}DetailedResults`);
    if (detailedResults) {
        detailedResults.innerHTML = '';

        Object.entries(allPredictions).forEach(([disease, confidence]) => {
            const confidencePercent = (confidence * 100).toFixed(2);
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';

            // تمييز التشخيص الرئيسي
            const isMainDiagnosis = disease === diagnosis.arabic;
            const itemClass = isMainDiagnosis ? 'main-diagnosis' : '';

            resultItem.innerHTML = `
                <div class="disease-name ${itemClass}">${disease}</div>
                <div class="confidence-bar-container">
                    <div class="confidence-bar" style="width: ${confidencePercent}%"></div>
                </div>
                <div class="confidence-percent ${itemClass}">${confidencePercent}%</div>
            `;
            detailedResults.appendChild(resultItem);
        });
    }

    // عرض التوصيات
    const recommendationsDiv = document.getElementById(`${modelType}Recommendations`);
    if (recommendationsDiv) {
        recommendationsDiv.innerHTML = `
            <div class="alert alert-${diagnosis.confidence_color}">
                <strong>التشخيص:</strong> ${diagnosis.arabic}<br>
                <strong>مستوى الثقة:</strong> ${diagnosis.confidence_level} (${confidencePercent}%)
            </div>
            <h6>التوصيات الطبية:</h6>
            <ul class="recommendations-list">
                ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
            ${diagnosis.is_emergency ? `
            <div class="alert alert-danger mt-3">
                <i class="fas fa-exclamation-triangle"></i>
                <strong>تنبيه:</strong> هذه حالة طارئة تحتاج إلى تدخل فوري
            </div>
            ` : ''}
        `;
    }

    // إظهار قسم النتائج
    const resultsSection = document.getElementById(`${modelType}ResultsSection`);
    if (resultsSection) {
        resultsSection.style.display = 'block';
        animateResults(`${modelType}ResultsSection`);
    }
}

// دالة للتعامل مع الأخطاء
function showError(message) {
    // يمكنك استخدام Toast أو Alert جميل
    const errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed';
    errorDiv.style.top = '20px';
    errorDiv.style.left = '50%';
    errorDiv.style.transform = 'translateX(-50%)';
    errorDiv.style.zIndex = '9999';
    errorDiv.style.minWidth = '300px';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(errorDiv);

    // إزالة التنبيه تلقائياً بعد 5 ثواني
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }, 5000);
}

// دالة للحركات البصرية
function animateResults(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';

        setTimeout(() => {
            section.style.transition = 'all 0.5s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 100);
    }
}

// دالة لتحميل الصورة وعرض معاينة
function handleImageUpload(fileInput, previewImage, previewSection) {
    return new Promise((resolve, reject) => {
        const file = fileInput.files[0];

        if (!file) {
            reject('لم يتم اختيار ملف');
            return;
        }

        // التحقق من نوع الملف
        if (!file.type.startsWith('image/')) {
            reject('الملف يجب أن يكون صورة');
            return;
        }

        // التحقق من حجم الملف (5MB كحد أقصى)
        if (file.size > 5 * 1024 * 1024) {
            reject('حجم الصورة يجب أن يكون أقل من 5MB');
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {
            previewImage.src = e.target.result;
            previewSection.style.display = 'block';
            resolve(file);
        };

        reader.onerror = function () {
            reject('خطأ في قراءة الملف');
        };

        reader.readAsDataURL(file);
    });
}

// كشف العناصر عند التمرير
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);