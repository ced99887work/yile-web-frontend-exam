import { useMemo } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Box, Grid, Pagination, Skeleton, Stack } from '@mui/material';
import { useDevice } from '@/context/DeviceProvider';
import { composeMobileClass } from '@/utils';
import { useHome } from '../context/HomeProvider';
import JobCard from './JobCard';

const TableJobCard = () => {
  const navigate = useNavigate({ from: '/' });
  const { isMobile } = useDevice();
  const { page, totalPage, jobList, isFetchingJobList, perPage, errorJobList } =
    useHome();

  const gridSize = useMemo(() => {
    if (isMobile) {
      return {
        xs: 12,
      };
    }

    return {
      xs: 12,
      sm: 6,
      md: 4,
    };
  }, [isMobile]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    navigate({
      // 使用 replace 避免在 history 堆疊中新增一筆紀錄
      replace: true,
      // navigation 後預設會重設 scroll，這邊設為 false 避免 scroll 重置
      resetScroll: false,
      search: (prev) => ({
        ...prev,
        page: value,
      }),
    });
  };

  if (errorJobList) {
    return (
      <Box className={composeMobileClass('table-no-data', isMobile)}>
        發生錯誤，請稍後再試
      </Box>
    );
  }

  if (!isFetchingJobList && jobList.length === 0) {
    return (
      <Box className={composeMobileClass('table-no-data', isMobile)}>
        無資料
      </Box>
    );
  }

  return (
    <Stack spacing={isMobile ? 1.25 : 1.5}>
      {/* 卡片列表 */}
      <Grid container spacing={isMobile ? 1.25 : 2.25}>
        {!isFetchingJobList &&
          jobList.map((job) => (
            <Grid size={gridSize} key={job.id}>
              <JobCard job={job} />
            </Grid>
          ))}
        {isFetchingJobList &&
          Array.from({ length: perPage }).map((_, index) => (
            <Grid size={gridSize} key={index}>
              <Box className="custom-card-skeleton">
                <Stack spacing={1.25}>
                  <Skeleton variant="rectangular" height="30px" />
                  <Skeleton variant="text" width="30%" />
                  <Skeleton variant="text" width="30%" />
                  <Skeleton variant="text" width="50%" />
                  <Skeleton variant="rectangular" height="35px" />
                </Stack>
              </Box>
            </Grid>
          ))}
      </Grid>
      {/* 分頁 */}
      {totalPage > 0 && (
        <Box className="flex justify-center">
          <Pagination
            count={totalPage}
            page={page}
            onChange={handleChange}
            disabled={isFetchingJobList}
            siblingCount={3}
          />
        </Box>
      )}
    </Stack>
  );
};

export default TableJobCard;
