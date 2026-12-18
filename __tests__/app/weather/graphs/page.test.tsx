import Page from '@/app/weather/graphs/page';
import '@testing-library/jest-dom';
import { act } from 'react';
import { render, screen } from '@testing-library/react';
import { IAppConfig, loadAppConfig } from '@/services/configs/app-config.service';

const appConfig: IAppConfig = loadAppConfig();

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
