import React from 'react'
import './FlashCard.css'

const FlashCard = () => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [isFlipped, setIsFlipped] = React.useState(false);

    // Array of student data
    const students = [
        {
            name: 'John Doe',
            age: 15,
            grade: '10th Grade',
            email: 'john.doe@school.com',
            phone: '+1 234 567 8900',
            address: '123 Main Street, City, State 12345',
            hobby: 'Reading, Swimming, Coding',
            image: './img/Yoga-1.png'
        },
        {
            name: 'Jane Smith',
            age: 14,
            grade: '9th Grade',
            email: 'jane.smith@school.com',
            phone: '+1 234 567 8901',
            address: '456 Oak Avenue, Town, State 12346',
            hobby: 'Dancing, Painting, Guitar',
            image: './img/Yoga-2.png'
        },
        {
            name: 'Mike Johnson',
            age: 16,
            grade: '11th Grade',
            email: 'mike.johnson@school.com',
            phone: '+1 234 567 8902',
            address: '789 Pine Road, Village, State 12347',
            hobby: 'Basketball, Video Games, Cooking',
            image: './img/Yoga-3.png'
        },
        {
            name: 'Emily Brown',
            age: 15,
            grade: '10th Grade',
            email: 'emily.brown@school.com',
            phone: '+1 234 567 8903',
            address: '321 Elm Street, City, State 12348',
            hobby: 'Singing, Tennis, Writing',
            image: './img/Yoga-4.png'
        },
        {
            name: 'David Wilson',
            age: 17,
            grade: '12th Grade',
            email: 'david.wilson@school.com',
            phone: '+1 234 567 8904',
            address: '654 Maple Drive, Town, State 12349',
            hobby: 'Football, Science, Chess',
            image: './img/Yoga-5.png'
        },
        {
            name: 'Sarah Davis',
            age: 14,
            grade: '9th Grade',
            email: 'sarah.davis@school.com',
            phone: '+1 234 567 8905',
            address: '987 Cedar Lane, Village, State 12350',
            hobby: 'Swimming, Reading, Drama',
            image: './img/Yoga-6.png'
        },
        {
            name: 'Chris Martinez',
            age: 16,
            grade: '11th Grade',
            email: 'chris.martinez@school.com',
            phone: '+1 234 567 8906',
            address: '147 Birch Court, City, State 12351',
            hobby: 'Baseball, Music, Photography',
            image: './img/Yoga-7.png'
        },
        {
            name: 'Amanda Taylor',
            age: 15,
            grade: '10th Grade',
            email: 'amanda.taylor@school.com',
            phone: '+1 234 567 8907',
            address: '258 Walnut Way, Town, State 12352',
            hobby: 'Yoga, Meditation, Art',
            image: './img/Yoga-8.png'
        }
    ]

    const currentStudent = students[currentIndex];

    const nextStudent = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % students.length);
        setIsFlipped(false);
    }

    return (
        <div className='flashcard-container'>
            <div className='flashcard-wrapper'>
                <div className={`flashcard` + (isFlipped ? ' flipped' : '')} onClick={() => setIsFlipped(!isFlipped)}>
                    <div className='flashcard-front'>
                        <img
                            src={currentStudent.image}
                            alt={currentStudent.name}
                            className='flashcard-image'
                        />
                        <p className="flashcard-label">Click to see student details</p>
                    </div>
                    <div className='flashcard-back'>
                        <div className="flashcard-content">
                            <div className="flashcard-info">
                                <h2 className='flashcard-title'>{currentStudent.name}</h2>
                                <p className='flashcard-detail'><strong>Age:</strong> {currentStudent.age} years old</p>
                                <p className='flashcard-detail'><strong>Grade:</strong> {currentStudent.grade}</p>
                                <p className='flashcard-detail'><strong>Email:</strong> {currentStudent.email}</p>
                                <p className='flashcard-detail'><strong>Phone:</strong> {currentStudent.phone}</p>
                                <p className='flashcard-detail'><strong>Address:</strong> {currentStudent.address}</p>
                                <p className='flashcard-detail'><strong>Hobbies:</strong> {currentStudent.hobby}</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <button className='refresh-button' onClick={nextStudent}>
                Next Student
            </button>
            <p className="hint-text">Click the card to flip | Click button for next student</p>
        </div>

    )
}

export default FlashCard
