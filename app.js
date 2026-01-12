// ===== CONFIGURAÇÕES GERAIS =====
const API_GEOCODING = 'https://geocoding-api.open-meteo.com/v1/search';
const API_FORECAST = 'https://api.open-meteo.com/v1/forecast';
const BRASILIA_TIMEZONE = 'America/Sao_Paulo'; // Fuso horário de Brasília

// ===== ELEMENTOS DO DOM =====
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const suggestionsDiv = document.getElementById('suggestions');
const loadingDiv = document.getElementById('loading');
const errorMessageDiv = document.getElementById('errorMessage');
const currentWeatherSection = document.getElementById('currentWeather');
const hourlyForecastSection = document.getElementById('hourlyForecast');

// Elementos de tempo atual
const cityNameEl = document.getElementById('cityName');
const currentTimeEl = document.getElementById('currentTime');
const temperatureEl = document.getElementById('temperature');
const temperatureCard = document.getElementById('temperatureCard');
const windSpeedEl = document.getElementById('windSpeed');
const windDirectionEl = document.getElementById('windDirection');
const weatherConditionEl = document.getElementById('weatherCondition');
const humidityEl = document.getElementById('humidity');

// Elemento de tabela de previsão
const forecastTableBody = document.getElementById('forecastTableBody');

// ===== MAPEAMENTO DE CÓDIGOS METEOROLÓGICOS =====
const weatherCodes = {
    0: '🌤️ Céu Limpo',
    1: '🌤️ Céu Limpo',
    2: '⛅ Parcialmente Nublado',
    3: '☁️ Nublado',
    45: '🌫️ Nevoeiro',
    48: '🌫️ Nevoeiro',
    51: '🌧️ Chuva Leve',
    53: '🌧️ Chuva Moderada',
    55: '⛈️ Chuva Pesada',
    61: '🌧️ Chuva',
    63: '🌧️ Chuva Pesada',
    65: '⛈️ Chuva Muito Pesada',
    71: '❄️ Neve Leve',
    73: '❄️ Neve Moderada',
    75: '❄️ Neve Pesada',
    80: '🌦️ Chuva Moderada',
    81: '⛈️ Chuva Pesada',
    82: '⛈️ Chuva Muito Pesada',
    85: '❄️ Neve Moderada',
    86: '❄️ Neve Pesada',
    95: '⛈️ Tempestade',
    96: '⛈️ Tempestade com Granizo',
    99: '⛈️ Tempestade com Granizo Pesado'
};

// ===== DIREÇÕES DO VENTO =====
function getWindDirection(degrees) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
}

// ===== FORMATAÇÃO DE DATA/HORA (PADRÃO BRASILEIRO - FUSO BRASÍLIA) =====
function formatDateTime(dateString) {
    // A API já retorna hora em UTC, criamos Date sem 'Z' para evitar dupla conversão
    const date = new Date(dateString);
    
    // Opções para formato brasileiro
    const options = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: BRASILIA_TIMEZONE
    };
    
    const formatter = new Intl.DateTimeFormat('pt-BR', options);
    return formatter.format(date);
}

// ===== FORMATAÇÃO DE HORA PARA A TABELA =====
function formatTime(dateString) {
    // A API já retorna hora em UTC, criamos Date sem 'Z' para evitar dupla conversão
    const date = new Date(dateString);
    const options = {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: BRASILIA_TIMEZONE
    };
    const formatter = new Intl.DateTimeFormat('pt-BR', options);
    return formatter.format(date);
}

// ===== EXIBIR/OCULTAR ELEMENTOS =====
function showLoading(show) {
    loadingDiv.classList.toggle('hidden', !show);
}

function showError(message) {
    errorMessageDiv.innerHTML = message;
    errorMessageDiv.classList.remove('hidden');
    currentWeatherSection.classList.add('hidden');
    hourlyForecastSection.classList.add('hidden');
}

function hideError() {
    errorMessageDiv.classList.add('hidden');
}

// ===== DETERMINAR COR DA TEMPERATURA =====
function getTemperatureClass(temp) {
    if (temp < 5) {
        return 'temp-freezing'; // #bceeff - Azul Celeste
    } else if (temp < 10) {
        return 'temp-very-cold'; // #8fe3ff - Azul Claro
    } else if (temp < 15) {
        return 'temp-cold'; // #53d4ff - Azul Ciano
    } else if (temp < 20) {
        return 'temp-cool'; // Verde
    } else if (temp < 25) {
        return 'temp-moderate'; // Amarelo
    } else if (temp < 30) {
        return 'temp-warm'; // Laranja
    } else {
        return 'temp-hot'; // Vermelho
    }
}

// ===== BUSCAR CIDADES (GEOCODING) =====
async function searchCities(cityName) {
    if (!cityName.trim()) {
        suggestionsDiv.innerHTML = '';
        return;
    }

    try {
        const response = await fetch(
            `${API_GEOCODING}?name=${encodeURIComponent(cityName)}&count=10&language=pt&format=json`
        );
        const data = await response.json();

        // Limpar sugestões anteriores
        suggestionsDiv.innerHTML = '';

        if (!data.results || data.results.length === 0) {
            return;
        }

        // Exibir até 10 sugestões
        data.results.slice(0, 10).forEach(city => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            
            const countryName = city.country ? `, ${city.country}` : '';
            const adminName = city.admin1 ? ` (${city.admin1})` : '';
            suggestionItem.textContent = `${city.name}${adminName}${countryName}`;
            
            // Ao clicar na sugestão, buscar tempo
            suggestionItem.addEventListener('click', () => {
                const stateStr = city.admin1 ? `, ${city.admin1}` : '';
                cityInput.value = `${city.name}${stateStr}, ${city.country || ''}`;
                suggestionsDiv.innerHTML = '';
                getWeather(city.latitude, city.longitude, city.name, city.admin1, city.country);
            });

            suggestionsDiv.appendChild(suggestionItem);
        });
    } catch (error) {
        console.error('Erro ao buscar cidades:', error);
        showError('Erro ao conectar com o servidor de geocodificação. Tente novamente.');
    }
}

// ===== BUSCAR TEMPO (FORECAST) =====
async function getWeather(latitude, longitude, cityName, adminName, country) {
    showLoading(true);
    hideError();

    try {
        // Validação: timeout para requisição
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 segundos de timeout

        const response = await fetch(
            `${API_FORECAST}?latitude=${latitude}&longitude=${longitude}` +
            `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m` +
            `&hourly=temperature_2m,relative_humidity_2m,weather_code,precipitation,cloud_cover` +
            `&timezone=${BRASILIA_TIMEZONE}` +
            `&forecast_days=1`,
            { signal: controller.signal }
        );
        
        clearTimeout(timeoutId);
        
        // Validação: resposta HTTP
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();

        // Validação: dados da API
        if (data.error) {
            showError(`❌ Erro ao obter dados: ${data.error}. Tente novamente.`);
            showLoading(false);
            return;
        }

        // Validação: dados essenciais
        if (!data.current || !data.hourly) {
            showError('❌ Dados meteorológicos incompletos recebidos. Tente novamente.');
            showLoading(false);
            return;
        }

        // Exibir tempo atual
        displayCurrentWeather(data, cityName, adminName, country);

        // Exibir previsão horária
        displayHourlyForecast(data);

        showLoading(false);
    } catch (error) {
        showLoading(false);
        
        // Tratamento específico de erros
        if (error.name === 'AbortError') {
            showError('⏱️ A requisição demorou muito tempo. Verifique sua conexão e tente novamente.');
        } else if (!navigator.onLine) {
            showError('📡 Você está sem conexão com a internet. Verifique e tente novamente.');
        } else {
            showError('❌ Erro ao obter dados meteorológicos. Verifique sua conexão e tente novamente.');
        }
        console.error('Erro ao obter tempo:', error);
    }
}

// ===== EXIBIR TEMPO ATUAL =====
function displayCurrentWeather(data, cityName, adminName, country) {
    try {
        const current = data.current;

        // Validação: dados essenciais existem
        if (current === undefined || current.temperature_2m === undefined) {
            showError('❌ Dados de tempo atual incompletos. Tente novamente.');
            return;
        }

        // Nome da cidade com estado
        let displayCityName = cityName;
        if (adminName && adminName !== 'null') {
            displayCityName = `${cityName}, ${adminName}`;
        } else if (country && country !== 'null') {
            displayCityName = `${cityName}, ${country}`;
        }
        cityNameEl.textContent = displayCityName;

        // Data e hora com validação
        if (current.time) {
            currentTimeEl.textContent = formatDateTime(current.time);
        } else {
            currentTimeEl.textContent = 'Data/Hora indisponível';
        }

        // Temperatura
        const temp = Math.round(current.temperature_2m);
        temperatureEl.textContent = `${temp}°C`;
        
        // Aplicar cor dinâmica baseada na temperatura
        temperatureCard.className = 'weather-card ' + getTemperatureClass(current.temperature_2m);


        // Velocidade e direção do vento com validações
        if (current.wind_speed_10m !== undefined && current.wind_direction_10m !== undefined) {
            const windDir = getWindDirection(current.wind_direction_10m);
            windSpeedEl.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
            windDirectionEl.textContent = `Direção: ${windDir} (${current.wind_direction_10m}°)`;
        } else {
            windSpeedEl.textContent = 'Indisponível';
            windDirectionEl.textContent = '';
        }

        // Condição climática
        const weatherCode = current.weather_code;
        const weatherDescription = weatherCodes[weatherCode] || '❓ Condição Desconhecida';
        weatherConditionEl.textContent = weatherDescription;

        // Umidade com validação
        if (current.relative_humidity_2m !== undefined) {
            humidityEl.textContent = `${current.relative_humidity_2m}%`;
        } else {
            humidityEl.textContent = 'Indisponível';
        }

        // Mostrar seção de tempo atual
        currentWeatherSection.classList.remove('hidden');
    } catch (error) {
        console.error('Erro ao exibir tempo atual:', error);
        showError('❌ Erro ao processar dados de tempo. Por favor, tente novamente.');
    }
}

// ===== EXIBIR PREVISÃO HORÁRIA =====
function displayHourlyForecast(data) {
    try {
        const hourly = data.hourly;
        
        // Validar dados
        if (!hourly || !hourly.time || !hourly.temperature_2m) {
            console.warn('Dados horários incompletos:', hourly);
            return;
        }
        
        // Limpar tabela
        forecastTableBody.innerHTML = '';

        // Encontrar o índice da hora atual (primeira entrada depois da hora atual)
        const currentDateTime = new Date(data.current.time + 'Z');
        let startIndex = 0;

        // Buscar o primeiro horário que é posterior ao tempo atual
        for (let i = 0; i < hourly.time.length; i++) {
            const hourTime = new Date(hourly.time[i] + 'Z');
            if (hourTime > currentDateTime) {
                startIndex = i;
                break;
            }
        }

        // Garantir que temos pelo menos 5 horas de dados disponíveis
        const endIndex = Math.min(startIndex + 5, hourly.time.length);
        
        // Exibir próximas 5 horas (ou menos se não houver dados suficientes)
        for (let i = startIndex; i < endIndex; i++) {
            // Validar que todos os dados existem
            if (hourly.temperature_2m[i] === undefined || 
                hourly.relative_humidity_2m[i] === undefined ||
                hourly.cloud_cover[i] === undefined) {
                continue;
            }

            const row = document.createElement('tr');
            
            // Hora formatada
            const timeCell = document.createElement('td');
            timeCell.textContent = formatTime(hourly.time[i]);
            
            // Temperatura com unidade
            const tempCell = document.createElement('td');
            const temp = hourly.temperature_2m[i];
            tempCell.textContent = `${temp.toFixed(1)} °C`;
            
            // Umidade com unidade
            const humidityCell = document.createElement('td');
            const humidity = hourly.relative_humidity_2m[i];
            humidityCell.textContent = `${humidity} %`;
            
            // Precipitação com unidade
            const precipitationCell = document.createElement('td');
            const precipitation = hourly.precipitation[i] || 0;
            precipitationCell.textContent = `${precipitation.toFixed(1)} mm`;
            
            // Cobertura de nuvens com unidade
            const cloudCoverCell = document.createElement('td');
            const cloudCover = hourly.cloud_cover[i];
            cloudCoverCell.textContent = `${cloudCover} %`;
            
            row.appendChild(timeCell);
            row.appendChild(tempCell);
            row.appendChild(humidityCell);
            row.appendChild(precipitationCell);
            row.appendChild(cloudCoverCell);
            
            forecastTableBody.appendChild(row);
        }

        // Mostrar seção de previsão
        hourlyForecastSection.classList.remove('hidden');
    } catch (error) {
        console.error('Erro ao exibir previsão horária:', error);
        showError('❌ Erro ao processar dados de previsão. Por favor, tente novamente.');
    }
}

// ===== EVENT LISTENERS =====
// Buscar ao clicar no botão
searchBtn.addEventListener('click', async () => {
    const cityName = cityInput.value.trim();
    
    // Validação: campo vazio
    if (!cityName) {
        showError('⚠️ Por favor, digite o nome de uma cidade para continuar.');
        return;
    }

    suggestionsDiv.innerHTML = '';
    showLoading(true);
    hideError();
    
    try {
        // Validação: timeout para requisição
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 segundos de timeout

        const response = await fetch(
            `${API_GEOCODING}?name=${encodeURIComponent(cityName)}&count=1&language=pt&format=json`,
            { signal: controller.signal }
        );
        
        clearTimeout(timeoutId);
        
        // Validação: resposta HTTP
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Validação: dados da API
        if (!data || typeof data !== 'object') {
            showLoading(false);
            showError('❌ Resposta inválida do servidor. Tente novamente.');
            return;
        }
        
        // Validação: cidade não encontrada
        if (!data.results || data.results.length === 0) {
            showLoading(false);
            showError(`❌ Nenhuma cidade encontrada com o nome "<strong>${cityName}</strong>". Verifique a digitação e tente novamente.`);
            return;
        }
        
        const city = data.results[0];
        
        // Validação: dados da cidade
        if (!city.latitude || !city.longitude || !city.name) {
            showLoading(false);
            showError('❌ Dados incompletos recebidos. Tente outra cidade.');
            return;
        }
        
        showLoading(false);
        getWeather(city.latitude, city.longitude, city.name, city.admin1, city.country);
    } catch (error) {
        showLoading(false);
        
        // Tratamento específico de erros
        if (error.name === 'AbortError') {
            showError('⏱️ A requisição demorou muito tempo. Verifique sua conexão e tente novamente.');
        } else if (!navigator.onLine) {
            showError('📡 Você está sem conexão com a internet. Verifique e tente novamente.');
        } else {
            showError('❌ Erro ao conectar com o servidor. Verifique sua conexão e tente novamente.');
        }
        console.error('Erro na busca de cidade:', error);
    }
});

// Sugestões conforme digita
cityInput.addEventListener('input', (e) => {
    searchCities(e.target.value);
});

// Permitir buscar com Enter
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Fechar sugestões ao clicar fora
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
        suggestionsDiv.innerHTML = '';
    }
});

// ===== INICIALIZAÇÃO =====
// Limpar erros ao abrir a página
hideError();
