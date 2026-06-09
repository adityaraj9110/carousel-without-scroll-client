import { useEffect, useMemo, useState } from 'react';
import './App.css';

const images = ['url1', 'url2', 'url3'];

function App() {
  const [visibleIndex, setVisibleIndex] = useState(0);

  const lengthOfImgages = useMemo(() => images.length, [images]);

  const handleDotClick = (ind: number) => {
    setVisibleIndex(ind % lengthOfImgages);
  };

  useEffect(() => {
    let id: number;

    id = setInterval(() => {
      setVisibleIndex((prev: number) => {
        return (prev + 1) % lengthOfImgages;
      });
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div
        style={{
          display: 'flex',
          minHeight: '150px',
        }}
      >
        {images?.map((item, idx) => {
          const isVisible = visibleIndex === idx;
          return (
            <div
              style={{
                minWidth: '450px',
                minHeight: '150px',
                background: '#0000001a',
                border: '1px solid #000000',
                display: isVisible ? 'flex' : 'none',
              }}
            >
              {item}
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: 'flex',
          gap: '4px',
          justifySelf: 'center',
          alignSelf: 'center',
        }}
      >
        {Array.from({ length: images.length }).map((_, ind) => {
          const isSlectedIndex = visibleIndex === ind;
          return (
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: isSlectedIndex ? 'blue' : '#0000001a',
                cursor: 'pointer',
              }}
              onClick={() => handleDotClick(ind)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
