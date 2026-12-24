import { IWeatherData } from '@/types/weather/weather-data.domain';
import { ChartConfig } from '../ui/chart';
import { ChartLineDefault } from '../ui/chart-line-default';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue
} from '../ui/select';
import { useEffect, useState } from 'react';
import IWeatherHelperService from '@/services/weather/weather-helper.service';
import { ThinPaddingBar } from './padding-bar';
import { IAppConfig, loadAppConfig } from '@/services/configs/app-config.service';

interface WeatherChartProps {
    liveData?: IWeatherData[];
    historicalData?: IWeatherData[];
}

const appConfig: IAppConfig = loadAppConfig();

const chartConfig = {
    tempf: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[0],
        color: 'var(--chart-1)'
    },
    feelsLike: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[1],
        color: 'var(--chart-2)'
    },
    dewPoint: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[2],
        color: 'var(--chart-3)'
    },
    humidity: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[3],
        color: 'var(--chart-4)'
    },
    hourlyrainin: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[4],
        color: 'var(--chart-5)'
    },
    dailyrainin: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[5],
        color: 'var(--chart-5)'
    },
    baromabsin: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[6],
        color: 'var(--chart-1)'
    },
    windspdmph_avg10m: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[7],
        color: 'var(--chart-2)'
    },
    winddir_avg10m: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[8],
        color: 'var(--chart-3)'
    },
    windgustmph: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[9],
        color: 'var(--chart-4)'
    },
    uv: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[10],
        color: 'var(--chart-5)'
    },
    solarradiation: {
        label: appConfig.WEATHER_GRAPH_LABEL_LIST[11],
        color: 'var(--chart-1)'
    }
} satisfies ChartConfig;

const axisMapper = (value: any) => {
    const strValue: string = value as string;

    const localeTime = new Date(strValue).toLocaleString('en-US', { timeZone: 'America/New_York' });

    return `${localeTime}`;
};

const getSelectedGraphLabel = (selectedGraph: string) => {
    return appConfig.WEATHER_GRAPH_LABEL_LIST.at(
        appConfig.WEATHER_GRAPH_KEY_LIST.indexOf(selectedGraph)
    );
};

export function WeatherChart(props: WeatherChartProps) {
    const [selectedGraph, setSelectedGraph] = useState<string>(appConfig.WEATHER_GRAPH_KEY_LIST[0]);
    const [selectedDataSet, setSelectedDataSet] = useState<string>(
        appConfig.WEATHER_GRAPH_DATASET_LIST[0]
    );
    const [liveData, setLiveData] = useState<IWeatherData[]>();
    const [historicalData, setHistoricalData] = useState<IWeatherData[]>();
    const [graphData, setGraphData] = useState<IWeatherData[]>();
    const helperService = new IWeatherHelperService();

    useEffect(() => {
        if (!graphData) {
            setGraphData(liveData);
        }
    });

    useEffect(() => {
        let count: number = 0;
        let liveDataList: IWeatherData[] = [];

        if (props.liveData) {
            for (const row of props.liveData) {
                if (count % 12 == 0) {
                    liveDataList.push({
                        ...row,
                        baromabsin: helperService.getPressureInMbar(row.baromabsin)
                    });
                }
                count++;
            }
        }

        liveDataList.sort((a, b) => {
            if (a.date < b.date) {
                return 1;
            }
            return -1;
        });

        setLiveData(liveDataList);
        setGraphData(liveDataList);
    }, [props.liveData]);

    useEffect(() => {
        let count: number = 0;
        let historicalDataList: IWeatherData[] = [];

        if (props.historicalData) {
            for (const row of props.historicalData) {
                if (count % 2 == 0) {
                    historicalDataList.push({
                        ...row
                    });
                }
                count++;
            }
        }

        historicalDataList.sort((a, b) => {
            if (a.date < b.date) {
                return 1;
            }
            return -1;
        });

        setHistoricalData(historicalDataList);
    }, [props.historicalData]);

    const handleWeatherData = async () => {
        if (selectedDataSet == appConfig.WEATHER_GRAPH_DATASET_LIST[0]) {
            setGraphData(liveData);
        } else if (selectedDataSet == appConfig.WEATHER_GRAPH_DATASET_LIST[1]) {
            setGraphData(historicalData);
        }
    };

    useEffect(() => {
        handleWeatherData();
    }, [selectedDataSet]);

    return (
        <div className="flex flex-col">
            <div className="flex flex-row items-center">
                <Select
                    onValueChange={(value) => {
                        setSelectedGraph(value);
                    }}
                    defaultValue={appConfig.WEATHER_GRAPH_KEY_LIST[0]}
                >
                    <SelectTrigger className="w-62.5">
                        <SelectValue placeholder={''} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_GROUPS_LIST[0]}
                            </SelectLabel>
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[0]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[0]}
                            </SelectItem>
                            {selectedDataSet == appConfig.WEATHER_GRAPH_DATASET_LIST[0] ? (
                                <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[1]}>
                                    {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[1]}
                                </SelectItem>
                            ) : (
                                <></>
                            )}
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[2]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[2]}
                            </SelectItem>
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[3]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[3]}
                            </SelectItem>
                            {selectedDataSet == appConfig.WEATHER_GRAPH_DATASET_LIST[0] ? (
                                <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[4]}>
                                    {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[4]}
                                </SelectItem>
                            ) : (
                                <></>
                            )}
                            {selectedDataSet == appConfig.WEATHER_GRAPH_DATASET_LIST[1] ? (
                                <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[5]}>
                                    {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[5]}
                                </SelectItem>
                            ) : (
                                <></>
                            )}
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[6]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[6]}
                            </SelectItem>
                        </SelectGroup>
                        <SelectGroup>
                            <SelectLabel>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_GROUPS_LIST[1]}
                            </SelectLabel>
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[7]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[7]}
                            </SelectItem>
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[8]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[8]}
                            </SelectItem>
                            {selectedDataSet == appConfig.WEATHER_GRAPH_DATASET_LIST[0] ? (
                                <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[9]}>
                                    {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[9]}
                                </SelectItem>
                            ) : (
                                <></>
                            )}
                        </SelectGroup>
                        <SelectGroup>
                            <SelectLabel>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_GROUPS_LIST[2]}
                            </SelectLabel>
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[10]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[10]}
                            </SelectItem>
                            <SelectItem value={appConfig.WEATHER_GRAPH_KEY_LIST[11]}>
                                {appConfig.WEATHER_GRAPH_DATA_SELECT_OPTIONS_LIST[11]}
                            </SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <Select
                    onValueChange={(value) => {
                        setSelectedDataSet(value);
                    }}
                    defaultValue={appConfig.WEATHER_GRAPH_DATASET_LIST[0]}
                >
                    <SelectTrigger className="w-62.5">
                        <SelectValue placeholder={''} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value={appConfig.WEATHER_GRAPH_DATASET_LIST[0]}>
                                {appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[0]}
                            </SelectItem>
                            <SelectItem value={appConfig.WEATHER_GRAPH_DATASET_LIST[1]}>
                                {appConfig.WEATHER_GRAPH_DATASET_LABEL_LIST[1]}
                            </SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
            <br></br>
            <ThinPaddingBar></ThinPaddingBar>
            <br></br>
            <ChartLineDefault
                footerNotes={getSelectedGraphLabel(selectedGraph)}
                chartData={graphData as any[]}
                xAxisKey={appConfig.WEATHER_GRAPH_KEY_LIST[12]}
                xAxisLabelMapper={axisMapper}
                yAxisKey={selectedGraph}
                chartConfig={chartConfig}
                displayYAxis={true}
                xAxisReversed={true}
            ></ChartLineDefault>
        </div>
    );
}
