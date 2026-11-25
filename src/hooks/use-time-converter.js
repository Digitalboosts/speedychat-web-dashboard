import { useState, useEffect } from 'react';

const useFormattedDate = (inputDate) => {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    if (inputDate) {
      const date = new Date(inputDate);

      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
      const year = date.getFullYear();

      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');

      const formatted = `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
      setFormattedDate(formatted);
    }
  }, [inputDate]);

  return formattedDate;
};

export default useFormattedDate;
