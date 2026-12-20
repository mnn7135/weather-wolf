import Page from '@/app/tools/page';
import '@testing-library/jest-dom';
import { act } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { IAppConfig, loadAppConfig } from '@/services/configs/app-config.service';
import { IWeatherData } from '@/types/weather/weather-data.domain';
import { WeatherContext, WeatherContextType } from '@/components/providers/weatherDataProvider';

const appConfig: IAppConfig = loadAppConfig();

const WEATHER_DATA_MOCK: IWeatherData = {
    baromabsin: 0,
    tempf: 0,
    humidity: 0,
    dailyrainin: 0,
    solarradiation: 0,
    uv: 0,
    dewPoint: 0,
    date: new Date()
};

const WEATHER_PROVIDER_MOCK: WeatherContextType = {
    historicalWeatherData: [WEATHER_DATA_MOCK],
    liveWeatherData: [WEATHER_DATA_MOCK],
    sunData: null,
    predictionService: null,
    analysisService: null,
    submittedToday: false,
    loading: false
};

// Run Tests
describe('simple rendering test', () => {
    it('renders the tools page', async () => {
        await act(async () => {
            render(<Page />);
        });

        const actual = screen.getByText(appConfig.TOOLS_TITLE);

        expect(actual).toBeInTheDocument();
    });
});

describe('simple function test', () => {
    it('disables the submit button when data is submitted', async () => {
        jest.mock('@/services/weather/weather-data.service', () => {
            return {
                hasSubmittedWeatherToday: jest.fn(() => {
                    return true;
                })
            };
        });

        await act(async () => {
            render(
                <WeatherContext.Provider
                    value={{
                        ...WEATHER_PROVIDER_MOCK,
                        submittedToday: true
                    }}
                >
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.TOOLS_SUBMIT_BUTTON_TEXT);

        expect(actual).toBeDisabled();
    });

    it('disables the submit button when live weather data is null', async () => {
        jest.mock('@/services/weather/weather-data.service', () => {
            return {
                hasSubmittedWeatherToday: jest.fn(() => {
                    return true;
                })
            };
        });

        await act(async () => {
            render(
                <WeatherContext.Provider
                    value={{
                        ...WEATHER_PROVIDER_MOCK,
                        liveWeatherData: null
                    }}
                >
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.TOOLS_SUBMIT_BUTTON_TEXT);

        expect(actual).toBeDisabled();
    });

    it('disables the submit button when live weather data is empty', async () => {
        jest.mock('@/services/weather/weather-data.service', () => {
            return {
                hasSubmittedWeatherToday: jest.fn(() => {
                    return true;
                })
            };
        });

        await act(async () => {
            render(
                <WeatherContext.Provider
                    value={{
                        ...WEATHER_PROVIDER_MOCK,
                        liveWeatherData: []
                    }}
                >
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.TOOLS_SUBMIT_BUTTON_TEXT);

        expect(actual).toBeDisabled();
    });

    it('enables the submit button when data is not submitted', async () => {
        jest.mock('@/services/weather/weather-data.service', () => {
            return {
                hasSubmittedWeatherToday: jest.fn(() => {
                    return false;
                })
            };
        });

        await act(async () => {
            render(
                <WeatherContext.Provider
                    value={{
                        ...WEATHER_PROVIDER_MOCK
                    }}
                >
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.TOOLS_SUBMIT_BUTTON_TEXT);

        expect(actual).toBeEnabled();
    });

    it('submits data to the database', async () => {
        jest.mock('@/services/weather/weather-data.service', () => {
            return {
                hasSubmittedWeatherToday: jest.fn(() => {
                    return false;
                }),
                postTodayWeatherData: jest.fn((data: IWeatherData) => {})
            };
        });

        await act(async () => {
            render(
                <WeatherContext.Provider
                    value={{
                        ...WEATHER_PROVIDER_MOCK,
                        submittedToday: false
                    }}
                >
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.TOOLS_SUBMIT_BUTTON_TEXT);

        expect(actual).toBeEnabled();

        await act(async () => {
            if (actual) {
                fireEvent.click(actual);
            }
        });

        expect(actual).toBeDisabled();
    });
});
