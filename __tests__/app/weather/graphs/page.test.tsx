import Page from '@/app/weather/graphs/page';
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
    date: new Date('2000-12-12T03:24:00')
};

const WEATHER_DATA_MOCK_2: IWeatherData = {
    baromabsin: 5,
    tempf: 5,
    humidity: 5,
    dailyrainin: 5,
    solarradiation: 5,
    uv: 5,
    dewPoint: 5,
    date: new Date('2000-12-13T03:24:00')
};

const WEATHER_PROVIDER_MOCK: WeatherContextType = {
    historicalWeatherData: [WEATHER_DATA_MOCK, WEATHER_DATA_MOCK_2],
    liveWeatherData: [WEATHER_DATA_MOCK, WEATHER_DATA_MOCK_2],
    sunData: null,
    predictionService: null,
    analysisService: null,
    submittedToday: false,
    loading: false
};

// Setup Mocks
jest.mock('recharts', () => {
    const OriginalModule = jest.requireActual('recharts');
    return {
        ...OriginalModule,
        ResponsiveContainer: ({ children }: any) => (
            <OriginalModule.ResponsiveContainer width={800} height={800}>
                {children}
            </OriginalModule.ResponsiveContainer>
        )
    };
});

// Run Tests
describe('simple rendering test', () => {
    it('renders the weather graphs page', async () => {
        await act(async () => {
            render(<Page />);
        });

        const actual = screen.getByText(appConfig.WEATHER_GRAPHS_TITLE);

        expect(actual).toBeInTheDocument();
    });
});

describe('simple function test', () => {
    it('sets the dropdown default as outdoor temperature', async () => {
        await act(async () => {
            render(
                <WeatherContext.Provider value={WEATHER_PROVIDER_MOCK}>
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[0]);

        expect(actual).toBeInTheDocument();
    });

    it('sets the data dropdown default as live data', async () => {
        await act(async () => {
            render(
                <WeatherContext.Provider value={WEATHER_PROVIDER_MOCK}>
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[0]);

        expect(actual).toBeInTheDocument();
    });

    it('displays fetched weather data on the graph', async () => {
        await act(async () => {
            render(
                <WeatherContext.Provider value={WEATHER_PROVIDER_MOCK}>
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const actual = screen.getByText(appConfig.WEATHER_GRAPH_LABEL_LIST[0]);

        expect(actual).toBeInTheDocument();
    });

    it('allows changing the current displayed weather data', async () => {
        window.HTMLElement.prototype.scrollIntoView = function () {};

        await act(async () => {
            render(
                <WeatherContext.Provider value={WEATHER_PROVIDER_MOCK}>
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const selectButton = screen.getByText(appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[0]);

        await act(async () => {
            if (selectButton) {
                fireEvent.click(selectButton);
            }
        });

        const selectOption = screen.getByText(appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[1]);

        await act(async () => {
            if (selectOption) {
                fireEvent.click(selectOption);
            }
        });

        const actual = screen.getByText(appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[1]);

        expect(actual).toBeInTheDocument();
    });

    it('allows changing the displayed weather condition', async () => {
        window.HTMLElement.prototype.scrollIntoView = function () {};

        await act(async () => {
            render(
                <WeatherContext.Provider value={WEATHER_PROVIDER_MOCK}>
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const selectButton = screen.getByText(appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[0]);

        await act(async () => {
            if (selectButton) {
                fireEvent.click(selectButton);
            }
        });

        const selectOption = screen.getByText(appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[3]);

        await act(async () => {
            if (selectOption) {
                fireEvent.click(selectOption);
            }
        });

        const actual = screen.getByText(appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[3]);

        expect(actual).toBeInTheDocument();
    });

    it('displays the graph when historical data is null', async () => {
        await act(async () => {
            render(
                <WeatherContext.Provider
                    value={{
                        ...WEATHER_PROVIDER_MOCK,
                        historicalWeatherData: null
                    }}
                >
                    <Page />
                </WeatherContext.Provider>
            );
        });

        const selectButton = screen.getByText(appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[0]);

        await act(async () => {
            if (selectButton) {
                fireEvent.click(selectButton);
            }
        });

        const selectOption = screen.getByText(appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[1]);

        await act(async () => {
            if (selectOption) {
                fireEvent.click(selectOption);
            }
        });

        const actual = screen.getByText(appConfig.WEATHER_GRAPH_LABEL_LIST[0]);

        expect(actual).toBeInTheDocument();
    });

    it('displays the graph when live data is null', async () => {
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

        const actual = screen.getByText(appConfig.WEATHER_GRAPH_LABEL_LIST[0]);

        expect(actual).toBeInTheDocument();
    });

    it('shows the last year data section when clicking the collapsible', async () => {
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

        const collapsibleButton = screen.getByText(appConfig.LAST_YEAR_TODAY_TITLE);

        await act(async () => {
            if (collapsibleButton) {
                fireEvent.click(collapsibleButton);
            }
        });

        const actual = screen.getByText(appConfig.WEATHER_DATA_LABELS_LIST[5]);

        expect(actual).toBeInTheDocument();
    });
});
