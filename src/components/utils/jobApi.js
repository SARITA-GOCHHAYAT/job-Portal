export const fetchJobs = async () => {
  try {
    const res = await fetch("https://remoteok.com/api");
    const data = await res.json();

    // Remove the first object (terms & meta)
    return data.slice(1).map(job => ({
      id: job.id,
      slug: job.slug,
      company: job.company,
      logo: job.company_logo || job.logo,
      position: job.position,
      tags: job.tags || [],
      location: job.location,
      description: job.description,
      apply_url: job.apply_url,
      salary_min: job.salary_min,
      salary_max: job.salary_max,
    }));
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
};
