-- Create pets table
CREATE TABLE IF NOT EXISTS pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  breed TEXT NOT NULL,
  age TEXT NOT NULL,
  gender TEXT NOT NULL,
  weight TEXT,
  location TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  avatar_url TEXT,
  tags TEXT[],
  is_vaccinated BOOLEAN DEFAULT false,
  is_neutered BOOLEAN DEFAULT false,
  is_chipped BOOLEAN DEFAULT false,
  type TEXT NOT NULL CHECK (type IN ('dog', 'cat', 'bird', 'other')),
  status TEXT CHECK (status IN ('new', 'popular')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID REFERENCES pets(id),
  applicant_name TEXT NOT NULL,
  applicant_email TEXT NOT NULL,
  applicant_phone TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert initial data
INSERT INTO pets (name, breed, age, gender, weight, location, description, image_url, avatar_url, tags, is_vaccinated, is_neutered, is_chipped, type, status)
VALUES 
('Buddy', '金毛寻回犬', '2个月', '公', '5kg', '纽约布鲁克林', 'Buddy 是完美的伴侣！它性格温顺，最喜欢被揉肚子和在公园散步。它和孩子及其他狗狗相处得非常好，是一个寻找忠诚毛孩子家庭的完美选择。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3iEvhXwVFVc8D7f8pc0XEUUUba7iT_sI48NhKuoE65wxvYLlfcw082IPshcOp7ajeCmFWhX4arKhKleeIk6Z-t4eMZW12hSdcY6GHXZlzXIap67xTUuWC-p0nwu8Qf3cyAgHiZNIc9PxsIaYa8CutvT2rGv7JXRof_oR4AtTNdk4Yi1pl_He_Qmi1QYoa2X7XncNqOrWRYB8iCywZi_Y5zkgX3nFZODuglHXBLPIU-D406LYjoFkrjUTaw4XE75f-2mZZyQFBl7Nh', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDT57NvC-JcOObGp_Cr_V2Tg3F1p-dJkdKu5d4HbuxY9lgPmCMSfGMPsUwGv-9CMRa7OASDto6RzYVN6FqMeP1bDDPbmYz8uISkzSbUrOPUcLF-c4ruGjS3hxRkRgVR4B7-gFLaDR7jGUKtwskahQwauJDCsaWEIdj9szu915TAM0M6kCKQ_4YcsvjV7heSKHpdj_IoWHHg46r38KWa7w3OkrdKRWL0dSDcXxUZQKHbZ0tngniY_7-LSWf6CWNY9N8vvxEsJkHdDohb', ARRAY['友好且爱玩', '非常适合活跃的家庭'], true, true, true, 'dog', 'new'),
('Luna', '波斯猫', '1岁', '母', '3kg', '德州奥斯汀', 'Luna 是一只优雅的波斯猫，喜欢安静的环境。她非常亲人，喜欢在阳光下打盹。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuQIgYaS7qYfLFk2vDhaB6DRErsuknaB20RET-ApJ-6poctPCV4BxBVOfibAUeaHwjZqkHwBzRGFwehhhpdqsZeXGx1GCw0FZZFjjwEYCsmhvAHVjptCaKUc4-GFJWoMj4UqoNKGFn8Uu9miKCV3Ltewp5d0_6wEG7PXAbBvsVdGmFAo0LW0TZ3W8hZ-x3JNr44_7Xq56HZqnIc3cfdKj6zEGqw11r1OrsDeXolh5RoyL8ka51ClS2UuvJ6g3YL_EKl9ssnwzpD2RJ', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuQIgYaS7qYfLFk2vDhaB6DRErsuknaB20RET-ApJ-6poctPCV4BxBVOfibAUeaHwjZqkHwBzRGFwehhhpdqsZeXGx1GCw0FZZFjjwEYCsmhvAHVjptCaKUc4-GFJWoMj4UqoNKGFn8Uu9miKCV3Ltewp5d0_6wEG7PXAbBvsVdGmFAo0LW0TZ3W8hZ-x3JNr44_7Xq56HZqnIc3cfdKj6zEGqw11r1OrsDeXolh5RoyL8ka51ClS2UuvJ6g3YL_EKl9ssnwzpD2RJ', ARRAY['安静优雅', '亲人'], true, true, false, 'cat', 'popular'),
('Max', '法国斗牛犬', '3岁', '公', '12kg', '加州洛杉矶', 'Max 是一个充满活力的小家伙，总是戴着他的墨镜（开玩笑的）。他非常适合城市生活。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLuqi90QbA2MnXwdat6fl2jn4QGhyvoB9-mTOjDMxvTQ5CptMeCmSsP78Mx_Yv6Adsqxg5IDwXv_xuyCg-EojJragZhV5Pu_ttrjzmvj7-yFZQ5c7SszJKO-IR00PkCG3Az0mlDfeE_O8OUNZNMxSF2kxutp5X-BP515cpM15QQD2QPFj-t0-hEvklYDNG3wjdI3eY6tpp-3NPqVOwNjGrsE7HNwpaPSJXijvkbje88wHNm16AGaqN5g7B4pOoi7p0HUCdAlGFkGZ1', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLuqi90QbA2MnXwdat6fl2jn4QGhyvoB9-mTOjDMxvTQ5CptMeCmSsP78Mx_Yv6Adsqxg5IDwXv_xuyCg-EojJragZhV5Pu_ttrjzmvj7-yFZQ5c7SszJKO-IR00PkCG3Az0mlDfeE_O8OUNZNMxSF2kxutp5X-BP515cpM15QQD2QPFj-t0-hEvklYDNG3wjdI3eY6tpp-3NPqVOwNjGrsE7HNwpaPSJXijvkbje88wHNm16AGaqN5g7B4pOoi7p0HUCdAlGFkGZ1', ARRAY['活泼', '适合公寓'], true, true, true, 'dog', NULL);
