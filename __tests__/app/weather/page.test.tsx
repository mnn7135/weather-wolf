import Page from '@/app/weather/page';
import '@testing-library/jest-dom';
import { act } from 'react';
import { render, screen } from '@testing-library/react';
import { IAppConfig, loadAppConfig } from '@/services/configs/app-config.service';
import { WeatherContextType, WeatherContext } from '@/components/providers/weatherDataProvider';
import { ISunDataResult } from '@/types/weather/sun-data.domain';
import { IWeatherData } from '@/types/weather/weather-data.domain';
import IWeatherAnalysisService from '@/services/weather/weather-analysis.service';
import IWeatherPredictionService from '@/services/weather/weather-prediction.service';
import { IWeatherConfig, loadWeatherConfig } from '@/services/configs/weather-config.service';

const appConfig: IAppConfig = loadAppConfig();
const weatherConfig: IWeatherConfig = loadWeatherConfig();

const WEATHER_DATA_MOCK: IWeatherData = {
    baromabsin: 1000,
    tempf: 0,
    feelsLike: 0,
    humidity: 0,
    dailyrainin: 0,
    solarradiation: 0,
    uv: 0,
    dewPoint: 0,
    maxdailygust: 50,
    windspdmph_avg10m: 50,
    date: new Date('2000-12-12T03:24:00')
};

const WEATHER_DATA_MOCK_2: IWeatherData = {
    baromabsin: 5,
    tempf: 5,
    feelsLike: 5,
    humidity: 5,
    dailyrainin: 20,
    solarradiation: 5,
    uv: 5,
    dewPoint: 5,
    maxdailygust: 50,
    windspdmph_avg10m: 50,
    date: new Date('2000-12-13T03:24:00')
};

const WEATHER_DATA_MOCK_3: IWeatherData = {
    baromabsin: 0,
    tempf: 0,
    feelsLike: 0,
    humidity: 0,
    dailyrainin: 0,
    solarradiation: 0,
    uv: 0,
    dewPoint: 0,
    date: new Date('2000-12-12T03:24:00')
};

const WEATHER_DATA_MOCK_4: IWeatherData = {
    baromabsin: 5,
    tempf: 5,
    feelsLike: 0,
    humidity: 5,
    dailyrainin: 5,
    solarradiation: 5,
    uv: 5,
    dewPoint: 5,
    date: new Date('2000-12-13T03:24:00')
};

const SUN_DATA_MOCK: ISunDataResult = {
    sunrise: new Date(),
    sunset: new Date(),
    solar_noon: new Date(),
    day_length: 0,
    civil_twilight_begin: new Date(),
    civil_twilight_end: new Date(),
    nautical_twilight_begin: new Date(),
    nautical_twilight_end: new Date(),
    astronomical_twilight_begin: new Date(),
    astronomical_twilight_end: new Date()
};

const WEATHER_PROVIDER_MOCK: WeatherContextType = {
    historicalWeatherData: [WEATHER_DATA_MOCK, WEATHER_DATA_MOCK_2],
    liveWeatherData: [WEATHER_DATA_MOCK_2],
    sunData: SUN_DATA_MOCK,
    predictionService: new IWeatherPredictionService(
        [WEATHER_DATA_MOCK_2],
        [WEATHER_DATA_MOCK, WEATHER_DATA_MOCK_2],
        SUN_DATA_MOCK
    ),
    analysisService: new IWeatherAnalysisService(
        [WEATHER_DATA_MOCK_3, WEATHER_DATA_MOCK_4],
        SUN_DATA_MOCK
    ),
    submittedToday: false,
    loading: false
};

// Run Tests
describe('simple rendering test', () => {
    it('renders the weather page', async () => {
        await act(async () => {
            render(<Page />);
        });

        const actual = screen.getByText(appConfig.WEATHER_TITLE);

        expect(actual).toBeInTheDocument();
    });

    describe('simple function test', () => {
        it('determines the date from the weather data and displays the day', async () => {
            await act(async () => {
                render(
                    <WeatherContext.Provider value={WEATHER_PROVIDER_MOCK}>
                        <Page />
                    </WeatherContext.Provider>
                );
            });

            const actual = screen.getAllByText(RegExp(`${WEATHER_DATA_MOCK.date.getDate()}`));

            expect(actual[0]).toBeInTheDocument();
        });

        it('displays the current date when no data is provided', async () => {
            await act(async () => {
                render(
                    <WeatherContext.Provider
                        value={{
                            ...WEATHER_PROVIDER_MOCK,
                            liveWeatherData: null,
                            historicalWeatherData: null
                        }}
                    >
                        <Page />
                    </WeatherContext.Provider>
                );
            });

            const actual = screen.getAllByText(RegExp(`${new Date().getDate()}`));

            expect(actual[0]).toBeInTheDocument();
        });

        it('displays a weather alert when one is present', async () => {
            await act(async () => {
                render(
                    <WeatherContext.Provider
                        value={{
                            ...WEATHER_PROVIDER_MOCK,
                            analysisService: new IWeatherAnalysisService(
                                [WEATHER_DATA_MOCK, WEATHER_DATA_MOCK_2],
                                SUN_DATA_MOCK
                            )
                        }}
                    >
                        <Page />
                    </WeatherContext.Provider>
                );
            });

            const actual = screen.getByText(weatherConfig.WIND_ADVISORY.toUpperCase());

            expect(actual).toBeInTheDocument();
        });
    });
});
