import profileImg from '../img/profile-thumbnail.png';
import TestimonialCard from './TestimonialCard';

const App = () => {
    return (
        <div className="min-h-screen flex items-center p-4 bg-gray-50">
            <TestimonialCard 
                name="Sarah Dole"
                handle="@sarahdole"
                text="I've been searching for high-quality abstract images for my design projects, and this collection is a game-changer! The variety and creativity in these images are truly impressive. They add a unique touch to my work and have become an essential resource in my design toolkit."
                image={profileImg}/>
        </div>
    )
}

export default App;