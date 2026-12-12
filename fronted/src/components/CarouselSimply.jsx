import { useState } from 'react';
import ReactSimplyCarousrl from 'react-simply-carousel';
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.png';
import image4 from '../assets/image4.jpg';

 const CarouselSimply = () => {
    const [activeSlideIndex, setactiveSlideIndex] = useState(0);
    return(
        <div>
          <ReactSimplyCarousrl
          activeSlideIndex={activeSlideIndex}
          onRequestChange={setactiveSlideIndex}
          itemsToScroll={1}
          itemsToShow={1}
          autoplay={1}
          speed={500}
          delay={200}
          autoplayDelay={3000}
          forwardBtnProps={{
            style:{
                alignSelf: 'center',
                background: 'black',
                border: 'none',
                borderRadius: '50%',
                height:30,
                width: 30,
                fontSize:'20px',
                lineHeight: 1,
            }, children : <span>{`>`}</span>
          }}
          backwardBtnProps={{
            style:{
                alignSelf: 'center',
                background: 'black',
                border: 'none',
                borderRadius: '50%',
                height:30,
                width: 30,
                fontSize:'20px',
                lineHeight: 1,
            }, children : <span>{`<`}</span>
            
          }}>
            <img  src={image1} alt="image1" width={700} height={500}/>
            <img  src={image2} alt="image2" width={700} height={500}/>
            <img  src={image3} alt="image3" width={700} height={500}/>
            <img  src={image4} alt="image4" width={700} height={500}/>
          </ReactSimplyCarousrl>
        </div>
    );
}
export default CarouselSimply