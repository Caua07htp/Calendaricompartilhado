document.addEventListener('DOMContentLoaded', function() {
    const subjects = document.querySelectorAll('.subject-link');

    subjects.forEach(subject => {
        subject.addEventListener('click', function(event) {
            event.preventDefault();
            const subjectName = this.getAttribute('data-subject');
            window.location.href = `search.html?subject=${subjectName}`;
        });
    });
});