import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useSearch } from '@tanstack/react-router';
import { useGetEducationLevelListQuery } from '@/api/educationLevelList';
import { EducationLevel } from '@/api/educationLevelList/type';
import { useGetJobListQuery } from '@/api/jobs';
import { Job, JobFilter } from '@/api/jobs/type';
import { useGetSalaryLevelListQuery } from '@/api/salaryLevelList';
import { SalaryLevel } from '@/api/salaryLevelList/type';
import { useDevice } from '@/context/DeviceProvider';

const PER_PAGE = 6;
const PER_PAGE_MOBILE = 4;

type HomeContextValue = {
  page: number;
  perPage: number;
  jobFilter: JobFilter;
  totalPage: number;
  jobList: Job[];
  isFetchingJobList: boolean;
  refetchJobList: () => void;
  educationOptions: EducationLevel[];
  salaryOptions: SalaryLevel[];
  errorJobList: Error | null;
};

const HomeContext = createContext<HomeContextValue | null>(null);

type HomeProviderProps = {
  children: ReactNode;
};

export function HomeProvider({ children }: HomeProviderProps) {
  const { page, companyName, educationLevel, salaryLevel } = useSearch({
    from: '/',
    strict: true,
  });
  const { isMobile } = useDevice();
  // 總頁數，要維持資料重取時分頁頁碼不會被重置使用
  const [totalPage, setTotalPage] = useState(0);
  const perPage = useMemo(
    () => (isMobile ? PER_PAGE_MOBILE : PER_PAGE),
    [isMobile],
  );
  const jobFilter = useMemo(
    () => ({
      ...(companyName ? { company_name: companyName } : {}),
      ...(educationLevel ? { education_level: educationLevel } : {}),
      ...(salaryLevel ? { salary_level: salaryLevel } : {}),
    }),
    [companyName, educationLevel, salaryLevel],
  );
  const {
    data: dataJobList,
    isFetching: isFetchingJobList,
    refetch: refetchJobList,
    error: errorJobList,
  } = useGetJobListQuery({
    pre_page: perPage,
    page,
    ...jobFilter,
  });
  const { data: dataEducationLevelList } = useGetEducationLevelListQuery();
  const { data: dataSalaryLevelList } = useGetSalaryLevelListQuery();

  useEffect(() => {
    if (typeof dataJobList?.total === 'number') {
      setTotalPage(Math.ceil(dataJobList.total / perPage));
    }
  }, [dataJobList?.total, perPage]);

  return (
    <HomeContext.Provider
      value={{
        page,
        perPage,
        jobFilter,
        totalPage,
        jobList: dataJobList?.data ?? [],
        isFetchingJobList,
        refetchJobList,
        educationOptions: dataEducationLevelList ?? [],
        salaryOptions: dataSalaryLevelList ?? [],
        errorJobList,
      }}
    >
      {children}
    </HomeContext.Provider>
  );
}

export function useHome() {
  const context = useContext(HomeContext);

  if (!context) {
    throw new Error('useHome must be used within HomeProvider');
  }

  return context;
}
