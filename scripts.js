const studentTypeField = document.getElementById('studentType');
const religionField = document.getElementById('religion');
const civilField = document.getElementById('civil');

const fNameField = document.getElementById('fName');
const mNameField = document.getElementById('mName');
const lNameField = document.getElementById('lName');

const suffixField = document.getElementById('suffix');
const contactField = document.getElementById('contact');
const bDayField = document.getElementById('bDay');

const sexField = document.getElementById('sex');
const emailField = document.getElementById('email');
const nationalityField = document.getElementById('nationality');


const studentForm = document.getElementById('studentForm');

let appList = localStorage.getItem('applications') 
    ? JSON.parse(localStorage.getItem('applications')) 
    : [];

// removes any non-numeric characters immediately
contactField.addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9]/g, '');
    if (this.value.length > 11) {
        this.value = this.value.slice(0, 11);
    }
});

// load draft on startup
const savedDraft = localStorage.getItem('formDraft');

if (savedDraft) {
    const data = JSON.parse(savedDraft);
    
    // fill in fields
    studentTypeField.value = data.studentType || "";
    religionField.value = data.religion || "";
    civilField.value = data.civil || "";
    fNameField.value = data.fName || "";
    mNameField.value = data.mName || "";
    lNameField.value = data.lName || "";
    suffixField.value = data.suffix || "";
    contactField.value = data.contact || "";
    bDayField.value = data.bDay || "";
    sexField.value = data.sex || "";
    emailField.value = data.email || "";
    nationalityField.value = data.nationality || "";
}

// auto-save
studentForm.addEventListener('input', () => {
    const draft = {
        studentType: studentTypeField.value,
        religion: religionField.value,
        civil: civilField.value,
        fName: fNameField.value,
        mName: mNameField.value,
        lName: lNameField.value,
        suffix: suffixField.value,
        contact: contactField.value,
        bDay: bDayField.value,
        sex: sexField.value,
        email: emailField.value,
        nationality: nationalityField.value
    };
    
    localStorage.setItem('formDraft', JSON.stringify(draft));

    //checking ahsah
    console.log("Draft saved..."); 
});

//checks for validity
studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const requiredValues = [
        studentTypeField.value,
        religionField.value,
        civilField.value,
        fNameField.value,
        lNameField.value,
        contactField.value,
        bDayField.value,
        sexField.value,
        emailField.value,
        nationalityField.value
    ];

    const isAnyEmpty = requiredValues.some(val => val.trim() === "");

    if (isAnyEmpty) {
        alert("Please fill in all required fields");
    } else {
        const newApplication = {
            studentType: studentTypeField.value,
            religion: religionField.value,
            civil: civilField.value,
            firstName: fNameField.value,
            middleName: mNameField.value,
            lastName: lNameField.value,
            suffix: suffixField.value,
            contact: contactField.value,
            birthday: bDayField.value,
            sex: sexField.value,
            email: emailField.value,
            nationality: nationalityField.value,
            dateSubmitted: new Date().toLocaleString()
        };

        appList.push(newApplication);
        localStorage.setItem('applications', JSON.stringify(appList));
        alert("Application Submitted!");
        studentForm.reset();

        localStorage.removeItem('formDraft'); // wipe draft after successful submit
    }

    
});

console.table(appList);