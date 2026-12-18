import Page from '@/app/contact/page';
import '@testing-library/jest-dom';
import { act } from 'react';
import { render, screen } from '@testing-library/react';
import { IAppConfig, loadAppConfig } from '@/services/configs/app-config.service';

const appConfig: IAppConfig = loadAppConfig();

// Run Tests
describe('simple rendering test', () => {
    it('renders the contact page', async () => {
        await act(async () => {
            render(<Page />);
        });

        const actual = screen.getByText(appConfig.CONTACT_TITLE);

        expect(actual).toBeInTheDocument();
    });
});
