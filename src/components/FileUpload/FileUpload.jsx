import './FileUpload.css';

const FileUpload = ({ onDataLoad }) => {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        onDataLoad(data);
      } catch (error) {
        console.error('Error parsing JSON:', error);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className='file-upload-container'>
      <h1>Завантажити файл з телефонами</h1>
      <input type='file' onChange={handleFileChange} className='simple-file-input' accept='.json' />
    </div>
  );
};

export default FileUpload;
