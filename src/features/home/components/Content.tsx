import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Box, Button, MenuItem, Stack, TextField } from '@mui/material';
import { JobFilter } from '@/api/jobs/type';
import { useDevice } from '@/context/DeviceProvider';
import { composeMobileClass } from '@/utils';
import TableJobCard from './TableJobCard';
import { useHome } from '../context/HomeProvider';

const Content = () => {
  const navigate = useNavigate({ from: '/' });
  const { isMobile } = useDevice();
  const { educationOptions, salaryOptions } = useHome();
  /**
   * 暫存搜尋條件，等點擊搜尋按鈕時，再更新 jobFilter
   * 透過 params 更新來觸發 refetch
   * 避免每次輸入文字就觸發 refetchJobList，導致每次搜尋都從第一頁開始
   */
  const [formFilter, setFormFilter] = useState<JobFilter>({});

  const handleChangeCompanyName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormFilter({ ...formFilter, company_name: e.target.value });
  };

  const handleChangeEducationLevel = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setFormFilter({
      ...formFilter,
      education_level: Number(e.target.value),
    });
  };

  const handleChangeSalaryLevel = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormFilter({
      ...formFilter,
      salary_level: Number(e.target.value),
    });
  };

  const handleSearch = () => {
    navigate({
      // 使用 replace 避免在 history 堆疊中新增一筆紀錄
      replace: true,
      // navigation 後預設會重設 scroll，這邊設為 false 避免 scroll 重置
      resetScroll: false,
      search: (prev) => ({
        ...prev,
        page: 1,
        companyName: formFilter.company_name ?? '',
        educationLevel: formFilter.education_level ?? 0,
        salaryLevel: formFilter.salary_level ?? 0,
      }),
    });
  };

  return (
    <Box className={composeMobileClass('home-content', isMobile)}>
      <Stack spacing={isMobile ? 1.5 : 2.5} className="items-stretch">
        {/* 標題 */}
        <Stack direction="row" spacing={1.5} className="items-center">
          <Box className="home-content-title-icon" />
          <Box className={composeMobileClass('home-content-title', isMobile)}>
            適合前端工程師的好工作
          </Box>
        </Stack>
        {/* 篩選條件 */}
        {!isMobile && (
          <Stack direction="row" spacing={2.25} className="items-center">
            <TextField
              label="公司名稱"
              placeholder="請輸入公司名稱"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              sx={{ width: `${(647 / 1336) * 100}%` }}
              value={formFilter.company_name ?? ''}
              onChange={handleChangeCompanyName}
            />

            <TextField
              label="教育程度"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              select
              sx={{ width: `${(263.5 / 1336) * 100}%` }}
              value={formFilter.education_level ?? 0}
              onChange={handleChangeEducationLevel}
            >
              <MenuItem value={0}>不限</MenuItem>
              {educationOptions.map((education) => (
                <MenuItem key={education.id} value={education.id}>
                  {education.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="薪水範圍"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              select
              sx={{ width: `${(263.5 / 1336) * 100}%` }}
              value={formFilter.salary_level ?? 0}
              onChange={handleChangeSalaryLevel}
            >
              <MenuItem value={0}>不限</MenuItem>
              {salaryOptions.map((salary) => (
                <MenuItem key={salary.id} value={salary.id}>
                  {salary.label}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="contained"
              color="gray700"
              className="home-content-search-btn"
              sx={{
                width: `${(108 / 1336) * 100}%`,
              }}
              onClick={handleSearch}
            >
              條件搜尋
            </Button>
          </Stack>
        )}
        {/* 卡片 Table */}
        <TableJobCard />
      </Stack>
    </Box>
  );
};

export default Content;
