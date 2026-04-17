

const TestimonialCard = ({name, handle, text, image}) => {
    return (
            <figure className="bg-white rounded-lg shadow-md p-6 max-w-sm w-full">
                <figcaption className="flex items-center gap-4 mb-4">
                    <img src={image} alt="" className="w-12 h-12 rounded-full object-cover shrink-0"
                     loading="lazy"
                     decoding="async"/>
                    <div className="min-w-0">
                        <cite className="text-gray-900 font-semibold text-lg truncate non-italic">{name}</cite>
                        <p className="text-gray-500 text-sm truncate">{handle}</p>
                    </div>
                </figcaption>
                <blockquote className="text-gray-700 text-base leading-relaxed break-words">
                    <p>
                        {text}
                    </p>
                </blockquote>
            </figure>
    )
}

export default TestimonialCard;