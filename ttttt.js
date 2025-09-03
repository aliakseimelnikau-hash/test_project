async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Ошибка получения данных:', error);
    throw error;
  }
}

fetchData('https://lichess.org/aidZ77Ph/black#99')
  .then(data => console.log('Данные:', data))
  .catch(error => console.error('Ошибка обработки:', error))