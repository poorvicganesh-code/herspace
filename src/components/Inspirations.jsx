function Inspirations() {
    return (
      <div className="inspirations-section" id="inspirations">
        <h2>My Inspirations</h2>
        <p>A little inspiration for a peaceful and healthy life.</p>
  
        <div className="inspiration-grid">
          <div className="inspiration-card">
          <img
  src="https://images.unsplash.com/photo-1768728677938-5a44a0fcec26?auto=format&fit=crop&w=800&q=80"
  alt="Spiritual inspiration"
/>
            <h3>Spirituality</h3>
            <p>Find peace within yourself.</p>
          </div>
  
          <div className="inspiration-card">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"
              alt="Yoga and wellness"
            />
            <h3>Healthy Living</h3>
            <p>Take care of your body and mind.</p>
          </div>
  
          <div className="inspiration-card">
            <img
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
              alt="Peaceful nature"
            />
            <h3>Peaceful Moments</h3>
            <p>Slow down and enjoy the little things.</p>
          </div>
        </div>
      </div>
    );
  }
  
  export default Inspirations;