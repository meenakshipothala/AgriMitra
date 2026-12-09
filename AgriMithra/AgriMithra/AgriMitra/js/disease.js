// ==========================================
// AGRIMITRA DISEASE DETECTION
// ==========================================

let selectedDiseaseCrop = null;

let selectedImage = null;



// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const savedCrop =
            localStorage.getItem(
                "agrimitraSelectedCrop"
            );


        if (savedCrop) {

            selectDiseaseCrop(savedCrop);

        }


        const fileInput =
            document.getElementById(
                "leafImage"
            );


        if (fileInput) {

            fileInput.addEventListener(
                "change",
                handleImageSelection
            );

        }


        setupDragAndDrop();

    }
);



// ==========================================
// SELECT CROP
// ==========================================

function selectDiseaseCrop(crop) {

    selectedDiseaseCrop = crop;


    localStorage.setItem(
        "agrimitraSelectedCrop",
        crop
    );


    const cropCards =
        document.querySelectorAll(
            ".disease-crop-card"
        );


    cropCards.forEach(
        function (card) {

            card.classList.remove(
                "selected"
            );

        }
    );


    const selectedCard =
        document.querySelector(
            `[data-crop="${crop}"]`
        );


    if (selectedCard) {

        selectedCard.classList.add(
            "selected"
        );

    }


    updateAnalyzeButton();

}



// ==========================================
// OPEN FILE PICKER
// ==========================================

function openFilePicker() {

    document
        .getElementById("leafImage")
        .click();

}



// ==========================================
// IMAGE SELECTION
// ==========================================

function handleImageSelection(event) {

    const file =
        event.target.files[0];


    if (!file) {

        return;

    }


    processImage(file);

}



// ==========================================
// PROCESS IMAGE
// ==========================================

function processImage(file) {

    if (!file.type.startsWith("image/")) {

        alert(
            "Please select a valid image."
        );

        return;

    }


    selectedImage = file;


    const reader =
        new FileReader();


    reader.onload =
        function (event) {

            const preview =
                document.getElementById(
                    "imagePreview"
                );


            preview.src =
                event.target.result;


            document
                .getElementById(
                    "uploadContent"
                )
                .style.display =
                "none";


            document
                .getElementById(
                    "imagePreviewContainer"
                )
                .style.display =
                "flex";


            document
                .getElementById(
                    "imageActions"
                )
                .style.display =
                "flex";


            updateAnalyzeButton();

        };


    reader.readAsDataURL(file);

}



// ==========================================
// CHANGE IMAGE
// ==========================================

function changeImage(event) {

    event.stopPropagation();


    document
        .getElementById("leafImage")
        .click();

}



// ==========================================
// REMOVE IMAGE
// ==========================================

function removeImage(event) {

    if (event) {

        event.stopPropagation();

    }


    selectedImage = null;


    const fileInput =
        document.getElementById(
            "leafImage"
        );


    fileInput.value = "";


    document
        .getElementById(
            "imagePreview"
        )
        .src = "";


    document
        .getElementById(
            "uploadContent"
        )
        .style.display =
        "block";


    document
        .getElementById(
            "imagePreviewContainer"
        )
        .style.display =
        "none";


    document
        .getElementById(
            "imageActions"
        )
        .style.display =
        "none";


    document
        .getElementById(
            "predictionSection"
        )
        .style.display =
        "none";


    updateAnalyzeButton();

}



// ==========================================
// ENABLE / DISABLE ANALYZE
// ==========================================

function updateAnalyzeButton() {

    const button =
        document.getElementById(
            "analyzeButton"
        );


    if (
        selectedDiseaseCrop &&
        selectedImage
    ) {

        button.disabled = false;

    }

    else {

        button.disabled = true;

    }

}



// ==========================================
// DRAG AND DROP
// ==========================================

function setupDragAndDrop() {

    const uploadBox =
        document.getElementById(
            "uploadBox"
        );


    if (!uploadBox) {

        return;

    }


    uploadBox.addEventListener(
        "dragover",
        function (event) {

            event.preventDefault();

            uploadBox.classList.add(
                "dragging"
            );

        }
    );


    uploadBox.addEventListener(
        "dragleave",
        function () {

            uploadBox.classList.remove(
                "dragging"
            );

        }
    );


    uploadBox.addEventListener(
        "drop",
        function (event) {

            event.preventDefault();


            uploadBox.classList.remove(
                "dragging"
            );


            const file =
                event.dataTransfer.files[0];


            if (file) {

                processImage(file);

            }

        }
    );

}



// ==========================================
// ANALYZE LEAF
// ==========================================

function analyzeLeaf() {

    if (!selectedDiseaseCrop) {

        alert(
            "Please select a crop."
        );

        return;

    }


    if (!selectedImage) {

        alert(
            "Please upload a leaf image."
        );

        return;

    }


    const button =
        document.getElementById(
            "analyzeButton"
        );


    const message =
        document.getElementById(
            "analysisMessage"
        );


    button.disabled = true;

    button.textContent =
        "Analyzing...";


    message.textContent =
        "Preparing image for disease detection...";


    /*
       ========================================
       ML API WILL BE CONNECTED HERE LATER
       ========================================

       Example:

       const formData = new FormData();

       formData.append(
           "image",
           selectedImage
       );

       formData.append(
           "crop",
           selectedDiseaseCrop
       );

       fetch(
           "YOUR_BACKEND_URL/predict",
           {
               method: "POST",
               body: formData
           }
       )

       .then(response =>
           response.json()
       )

       .then(data => {

           showPrediction(data);

       });

    */


    // Temporary prototype behaviour

    setTimeout(
        function () {

            message.textContent =
                "ML model will be connected here.";

            button.textContent =
                "🔬 Analyze Leaf";

            button.disabled = false;

        },
        1000
    );

}



// ==========================================
// SHOW REAL ML PREDICTION
// ==========================================

function showPrediction(data) {

    document.getElementById(
        "resultDisease"
    ).textContent =
        data.disease;


    document.getElementById(
        "resultConfidence"
    ).textContent =
        data.confidence + "%";


    document.getElementById(
        "resultSymptoms"
    ).textContent =
        data.symptoms;


    document.getElementById(
        "resultTreatment"
    ).textContent =
        data.treatment;


    document.getElementById(
        "resultPrevention"
    ).textContent =
        data.prevention;


    const predictionSection =
        document.getElementById(
            "predictionSection"
        );


    predictionSection.style.display =
        "block";


    predictionSection.scrollIntoView(
        {
            behavior: "smooth"
        }
    );

}



// ==========================================
// SCAN AGAIN
// ==========================================

function scanAgain() {

    removeImage();


    window.scrollTo(
        {
            top: 0,
            behavior: "smooth"
        }
    );

}