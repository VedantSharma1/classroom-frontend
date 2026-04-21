import {BaseRecord, DataProvider, GetListParams, GetListResponse} from "@refinedev/core";

export type Subject = {
  id: string;
  courseCode: string;
  name: string;
  department: string;
  description: string;
};

export const mockSubjects: Subject[] = [
  {
    id: "1",
    courseCode: "CS101",
    name: "Introduction to Programming",
    department: "CS",
    description:
        "Covers programming fundamentals including variables, control flow, functions, and basic problem-solving techniques.",
  },
  {
    id: "2",
    courseCode: "MATH201",
    name: "Linear Algebra",
    department: "Math",
    description:
        "Introduces matrices, vectors, linear transformations, and systems of equations used in mathematics and computing.",
  },
  {
    id: "3",
    courseCode: "ENG150",
    name: "Academic Writing",
    department: "English",
    description:
        "Focuses on essay structure, critical reading, argument development, and clear written communication in academic contexts.",
  },
];

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource}:
  GetListParams): Promise<GetListResponse<TData>> => {
    if(resource !== 'subjects'){
      return {data: [] as TData[], total: 0};
    }

    return {
      data: mockSubjects as unknown as TData[],
      total: mockSubjects.length,
    }
  },

  getOne: async () => {throw new Error('This function is not present in mock') },
  create: async () => {throw new Error('This function is not present in mock') },
  update: async () => {throw new Error('This function is not present in mock') },
  deleteOne: async () => {throw new Error('This function is not present in mock') },

  getApiUrl: () => '',
}