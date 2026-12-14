'use client';

import { PaddingBar, SmallPaddingBar } from '@/components/weather-wolf/padding-bar';
import { WeatherChart } from '@/components/weather-wolf/weather-chart';
import { useWeatherContext } from '@/components/providers/weatherDataProvider';
import { Button } from '@/components/ui/button';
import { IAppConfig, loadAppConfig } from '@/services/configs/app-config.service';
import WeatherInfoListCard from '@/components/weather-wolf/weather-info-list-card';
import { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, ChevronUp } from 'lucide-react';

const config: IAppConfig = loadAppConfig();

export default function DataGraphsPage() {
    const { liveWeatherData, historicalWeatherData } = useWeatherContext();

    const [isHistoricalDataOpen, setIsHistoricalDataOpen] = useState<boolean>(false);

    /* Change this value as more weather data is submitted to make last year's
     * data display accurate.
     **/
    const LAST_YEAR_VALUE = 234;

    return (
        <div>
            <div className="flex flex-row">
                <div className="mt-1.5 pr-2 font-bold">{config.WEATHER_GRAPHS_LOCATION_TEXT}</div>
                <Button variant={'outline'}>{config.WEATHER_GRAPHS_LOCATION}</Button>
            </div>
            <PaddingBar></PaddingBar>
            <div className="p-2 text-3xl font-bold">{config.WEATHER_GRAPHS_TITLE}</div>
            <PaddingBar></PaddingBar>
            <br></br>
            <WeatherChart
                liveData={liveWeatherData ?? []}
                historicalData={historicalWeatherData ?? []}
            />
            <br></br>
            <PaddingBar></PaddingBar>
            <br></br>
            <Collapsible
                open={isHistoricalDataOpen}
                onOpenChange={setIsHistoricalDataOpen}
                className="flex flex-col gap-2"
            >
                <div className="flex items-center justify-center gap-4 px-4">
                    <CollapsibleTrigger asChild>
                        <Button className="w-full" variant="outline">
                            <div className="p-2 text-center text-xl">
                                {config.LAST_YEAR_TODAY_TITLE}
                            </div>
                            <SmallPaddingBar />
                            {isHistoricalDataOpen ? <ChevronUp /> : <ChevronDown />}
                            <span className="sr-only">Toggle</span>
                        </Button>
                    </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="flex flex-col gap-2">
                    <div className="flex flex-row justify-around">
                        {historicalWeatherData ? (
                            <WeatherInfoListCard
                                dataLabels={config.HISTORICAL_DATA_LABELS_LIST}
                                stretch={true}
                                weatherData={
                                    historicalWeatherData[
                                        historicalWeatherData.length - LAST_YEAR_VALUE
                                    ]
                                }
                                isHistoricalData={true}
                            ></WeatherInfoListCard>
                        ) : (
                            <div>{config.LOADING}</div>
                        )}
                    </div>
                </CollapsibleContent>
            </Collapsible>
            <br></br>
        </div>
    );
}
