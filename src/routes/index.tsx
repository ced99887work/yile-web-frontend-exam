import { createFileRoute } from '@tanstack/react-router';
import { Box } from '@mui/material';
import { useDevice } from '@/context/DeviceProvider';
import {
  composeMobileClass,
  toNonNegativeInt,
  toPositiveInt,
  toStringValue,
} from '@/utils';
import { HomeProvider } from '@/features/home/context/HomeProvider';
import Background from '@/features/home/components/Background';
import Content from '@/features/home/components/Content';

type Search = {
  page: number;
  companyName: string;
  educationLevel: number;
  salaryLevel: number;
};
export const Route = createFileRoute('/')({
  validateSearch: (search: Search) => {
    return {
      page: toPositiveInt(search.page, 1),
      companyName: toStringValue(search.companyName),
      ...(search.educationLevel !== undefined
        ? { educationLevel: toNonNegativeInt(search.educationLevel, 0) }
        : {}),
      ...(search.salaryLevel !== undefined
        ? { salaryLevel: toNonNegativeInt(search.salaryLevel, 0) }
        : {}),
    };
  },
  component: Home,
});

function Home() {
  const { isMobile } = useDevice();

  return (
    <HomeProvider>
      <Box className="home-page">
        <Box className="home-background-wrap">
          {/* 背景 */}
          <Background />
        </Box>

        {/* 內容 */}
        <Box className={composeMobileClass('home-content-wrap', isMobile)}>
          <Content />
        </Box>
      </Box>
    </HomeProvider>
  );
}
