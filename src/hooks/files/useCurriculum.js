import { useState, useEffect } from 'react';
import { curriculumService } from '../utils/api';

export const useCurriculum = (type = 'cbc') => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoading(true);
        const { data } = await curriculumService.getSubjects(type);
        setSubjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, [type]);

  const getTopics = async (subjectId) => {
    try {
      const { data } = await curriculumService.getTopics(subjectId);
      return data;
    } catch (err) {
      throw new Error(err.message);
    }
  };

  return { subjects, loading, error, getTopics };
};