interface ImgType {
  src: string;
  alt: string;
}

interface AttrType {
  period: string;
  contribution: string;
}

// 프로젝트 인터페이스
export interface Project {
  id: string;
  no: string;
  img?: ImgType[];
  type: string[];
  name: string;
  attr: AttrType[];
  desc: string;
  skill: string[];
  work?: string[];
  result: string[];
  site?: string;
}

// 스킬 인터페이스
export interface Skill {
  id: string;
  title: string;
  desc: string;
  skill: string[];
}

// 네비 인터페이스
export interface Nav {
  label: string;
  href: string;
}
