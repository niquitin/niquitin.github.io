/**
 * Nguồn dữ liệu tập trung của NiQuitin Hub.
 *
 * Hướng dẫn thêm dự án mới về sau:
 * 1. Thêm nhóm danh mục mới vào mảng `categories` (nếu cần).
 * 2. Thêm một đối tượng dự án vào mảng `projects` theo đúng mẫu của MeloVault / Vua Bàn Nhậu.
 * 3. Đặt icon + ảnh chụp màn hình WebP vào thư mục `assets/<project-id>/`.
 * 4. Chính sách bắt buộc: KHÔNG đặt đường dẫn tải file cài đặt Android trực tiếp (.a-p-k)
 *    hoặc link phát hành nội bộ của MeloVault trong tệp công khai này.
 */
window.NIQUITIN_HUB_DATA = {
  brand: {
    name: 'NiQuitin Hub',
    author: 'Nguyễn Dũng',
    tagline: 'Kho ứng dụng & dự án số thực tế'
  },
  categories: [
    { id: 'all', label: 'Tất cả ứng dụng' },
    { id: 'media', label: 'Nghe nhìn & Tiện ích' },
    { id: 'tools', label: 'Công cụ & Nhập liệu' },
    { id: 'party', label: 'Trò chơi & Tiệc tùng' }
  ],
  projects: [
    {
      id: 'melovault',
      category: 'media',
      categoryLabel: 'Nghe nhìn & Tiện ích',
      accent: 'teal',
      name: 'NiQMelo Player',
      url: 'https://niqmelo.pages.dev/',
      subtitle: 'Trình phát Nhạc Hi-End, USB DAC & Rạp phim đa nguồn cho Điện thoại, Tablet và Màn hình ngang',
      statusBadge: 'Google Play Alpha',
      platformBadge: 'Android 8.0+',
      fallbackVersion: 'v0.7.8',
      fallbackUpdated: '06/12/2026',
      liveVersionEndpoint: 'https://niqmelo.pages.dev/update.json',
      liveVersionType: 'melovault',
      icon: 'assets/melovault/icon.svg',
      summary:
        'Mở lên dùng ngay không bắt buộc đăng nhập: nghe nhạc Hi-End (SACD ISO, DSD, ALAC/FLAC 24-bit) xuất thẳng USB DAC Bit-Perfect kèm đồng hồ kim VU L/R, hoặc chuyển một chạm sang Rạp phim (LibVLC) xem mượt MKV/4K HEVC từ bộ nhớ thiết bị, Google Drive, OneDrive, Dropbox, pCloud, Jellyfin và ổ mạng NAS SMB/WebDAV.',
      highlights: [
        'SACD ISO · DSD · Xuất thẳng USB DAC & Đồng hồ VU',
        'Không gian Rạp phim 4K MKV/HEVC (LibVLC & Phụ đề rời)',
        'Trên máy · Google Drive · OneDrive · NAS SMB/WebDAV · TV Cast',
        '1 Giao diện Thống nhất: Điện thoại · Tablet · Màn hình lớn'
      ],
      keywords:
        'niqmelo melovault player nhac hi-end hi-res sacd iso dsd alac flac wav cue usb dac bit-perfect vu meter rap phim video mkv hevc libvlc phu de srt google drive onedrive dropbox pcloud jellyfin nas smb webdav melocast meloagent telegram tiktok facebook android tablet hai khung hoang hon liquid glass',
      screens: {
        phone: [
          {
            src: 'assets/melovault/phone-library.webp',
            width: 600,
            height: 1283,
            caption: 'Thư viện Hi-End đa nguồn · Giao diện thống nhất',
            alt: 'Thư viện nhạc Hi-End trên điện thoại Sony của NiQMelo Player với hàng AIFF, DSD, WAV, FLAC, tìm kiếm không dấu và lọc đa nguồn'
          },
          {
            src: 'assets/melovault/phone-player.webp',
            width: 600,
            height: 1283,
            caption: 'Studio Deck · Đồng hồ VU L/R nền đặc',
            alt: 'Màn hình Đang phát của NiQMelo Player trên điện thoại Sony với mặt đồng hồ kim VU L/R nền đen đặc thẳng trục phát FLAC 24-bit / 96 kHz'
          }
        ],
        tablet: [
          {
            src: 'assets/melovault/tablet-split.webp',
            width: 1100,
            height: 579,
            caption: '2 cột ngang · Đồng hồ VU L/R & Hàng đợi Drive 500 bài',
            alt: 'Giao diện thống nhất 2 cột ngang của NiQMelo Player với mặt đồng hồ kim VU L/R bên trái và Hàng đợi 500 bài Google Drive gọn sạch bên phải'
          }
        ]
      },
      actions: [
        {
          label: 'Khám phá NiQMelo Player',
          url: 'https://niqmelo.pages.dev/',
          variant: 'primary'
        },
        {
          label: 'Bước 1: Vào nhóm Tester',
          url: 'https://groups.google.com/g/melovault-testers',
          variant: 'secondary'
        },
        {
          label: 'Bước 2: Cài trên Google Play',
          url: 'https://play.google.com/apps/testing/app.melovault.player.open',
          variant: 'secondary'
        },
        {
          label: 'Nhóm hỗ trợ Telegram',
          url: 'https://t.me/melovaultmusicplayer',
          variant: 'ghost'
        }
      ],
      disclaimer:
        'Đang thử nghiệm kín trên Google Play (dùng chung 1 tài khoản Gmail cho Bước 1 & Bước 2) · Mở app là dùng ngay không bắt buộc Telegram. NiQMelo Player (tên mới của MeloVault Player) là ứng dụng độc lập, không liên kết với Telegram, Google, TikTok hay Meta.'
    },
    {
      id: 'vuabannhau',
      category: 'party',
      categoryLabel: 'Trò chơi & Tiệc tùng',
      accent: 'party',
      name: 'Vua Bàn Nhậu',
      url: 'https://vuabannhau.pages.dev/',
      subtitle: 'Party King Edition — Bộ 10 mini-game khuấy động bàn tiệc trên 1 thiết bị',
      statusBadge: 'Bản chính thức',
      platformBadge: 'Web/PWA · Android 7.0+ · 18+',
      fallbackVersion: 'v5.20.3',
      fallbackUpdated: '26/11/2026',
      liveVersionEndpoint: 'https://vuabannhau.pages.dev/android-latest.json',
      liveVersionType: 'vuabannhau',
      icon: 'assets/vuabannhau/icon.svg',
      summary:
        'Mở lên là chơi ngay cùng hội bạn tại bàn tiệc, sinh nhật hay chuyến đi xa: Vòng quay may mắn, Khám răng cá sấu, Đâm hải tặc, Bom hẹn giờ, Xúc xắc... Thao tác gọn một tay, chọn linh hoạt chế độ Bia hoặc Không cồn, chơi mượt cả khi tắt mạng.',
      highlights: [
        '10 mini-game tiệc tùng sôi động',
        'Chơi ngay trên Web không cần cài',
        'Bản Android chơi offline 100%',
        'Chế độ Bia / Không cồn vui văn minh'
      ],
      keywords:
        'vua ban nhau party king game tiec tung vong quay may man ca sau hai tac bom hen gio xuc xac pwa web android offline 18+',
      screens: {
        phone: [
          {
            src: 'assets/vuabannhau/phone-home.webp',
            width: 600,
            height: 1067,
            caption: 'Sảnh 10 mini-game tiệc tùng',
            alt: 'Màn hình chính Vua Bàn Nhậu trên điện thoại hiển thị các trò chơi tiệc tùng nổi bật như Vòng quay, Xoay chai, Khám răng cá sấu và Bom hẹn giờ'
          },
          {
            src: 'assets/vuabannhau/phone-wheel.webp',
            width: 600,
            height: 1067,
            caption: 'Vòng quay bàn tiệc trực quan',
            alt: 'Màn hình Vòng quay may mắn của Vua Bàn Nhậu trên điện thoại với bảng chia ô sắc nét và nút quay lớn dễ bấm bằng một tay'
          }
        ],
        tablet: [
          {
            src: 'assets/vuabannhau/tablet-home.webp',
            width: 1100,
            height: 619,
            caption: 'Giao diện sảnh rộng trên Máy tính bảng',
            alt: 'Giao diện sảnh chính Vua Bàn Nhậu trên máy tính bảng xoay ngang hiển thị đầy đủ bộ mini-game đặt giữa bàn tiệc'
          }
        ]
      },
      actions: [
        {
          label: 'Chơi ngay trên Web',
          url: 'https://vuabannhau.pages.dev/',
          variant: 'primary'
        },
        {
          label: 'Trang cài cho Android',
          url: 'https://vuabannhau.pages.dev/android.html',
          variant: 'secondary'
        }
      ],
      disclaimer:
        'Chỉ dành cho người từ 18 tuổi trở lên. Không ép uống; hỗ trợ đầy đủ chế độ đồ uống không cồn để mọi người cùng vui lành mạnh.'
    },
    {
      id: 'niqkey',
      category: 'tools',
      categoryLabel: 'Công cụ & Nhập liệu',
      accent: 'keyboard',
      name: 'NiQ KeyBoard',
      url: 'https://niqkey.pages.dev/',
      subtitle: 'Bàn phím Việt–Anh–Trung, Trợ lý hội thoại 2 chiều đa mô hình AI & Bàn phím số thông minh cho Android',
      statusBadge: 'Bản chính thức',
      platformBadge: 'Android 8.0+',
      fallbackVersion: 'v0.8.0',
      fallbackUpdated: '08/12/2026',
      liveVersionEndpoint: 'https://niqkey.pages.dev/android-latest.json',
      liveVersionType: 'niqkey',
      icon: 'assets/niqkey/icon.svg',
      summary:
        'Bộ gõ 100% bảng vần Telex chống biến dạng từ tiếng Anh, tự tách dính phím Cách, tích hợp gõ Tiếng Trung (Pinyin, Jianpin, Viết tay chữ Hán kèm nghĩa Việt), Trợ lý hội thoại 2 chiều kết nối đa mô hình AI (Gemini, Claude, OpenAI, OpenRouter, DeepSeek), nhập giọng nói AI có bộ đệm ngoại tuyến, bàn phím số tự nhận diện và bàn phím tách đôi màn hình ngang.',
      highlights: [
        '100% Telex · Bảo vệ tiếng Anh & Tự tách dính phím Cách',
        'Tiếng Trung Pinyin · Viết tay chữ Hán kèm nghĩa Việt',
        'Trợ lý hội thoại 2 chiều & Nhập giọng nói AI bền bỉ',
        'Bàn phím số tự nhận diện · Bàn phím tách đôi · 6 chủ đề'
      ],
      keywords:
        'niqkey niq keyboard ban phim go tieng viet telex tieng anh tieng trung pinyin jianpin viet tay chu han tro ly ai hoi thoai 2 chieu gemini claude openai openrouter deepseek giong noi voice ban phim so pin otp tach doi split keyboard android dong bo dam may',
      screens: {
        phone: [
          {
            src: 'assets/niqkey/phone-keyboard.webp',
            width: 600,
            height: 1400,
            caption: 'Gõ chính xác & Êm tay · Dải tiện ích đáy',
            alt: 'Bàn phím NiQ KeyBoard v0.8.0 chế độ tối trên điện thoại với chế độ Gõ chính xác & Êm tay kèm dải tiện ích hàng đáy'
          },
          {
            src: 'assets/niqkey/phone-themes.webp',
            width: 600,
            height: 1400,
            caption: '6 chủ đề giao diện & Gọn tay 1 chạm',
            alt: 'Màn hình Giao diện của NiQ KeyBoard hiển thị 6 chủ đề màu sắc áp dụng tức thì và nút Gọn tay 1 chạm'
          }
        ],
        tablet: [
          {
            src: 'assets/niqkey/tablet-split.webp',
            width: 1100,
            height: 619,
            caption: 'Bàn phím tách đôi trên Máy tính bảng & Màn hình ngang',
            alt: 'Bàn phím tách đôi NiQ KeyBoard v0.8.0 trên máy tính bảng màn hình ngang với hai phím Cách tiện thao tác hai ngón cái'
          }
        ]
      },
      actions: [
        {
          label: 'Khám phá NiQ KeyBoard',
          url: 'https://niqkey.pages.dev/',
          variant: 'primary'
        },
        {
          label: 'Trang cài cho Android',
          url: 'https://niqkey.pages.dev/android.html',
          variant: 'secondary'
        }
      ],
      disclaimer:
        'Ứng dụng độc lập, không quảng cáo, không theo dõi. Các tính năng trợ lý AI chỉ hoạt động khi người dùng tự thêm khóa API cá nhân; toàn bộ chức năng gõ Việt–Anh–Trung, bàn phím số và gõ tắt chạy hoàn toàn ngoại tuyến.'
    }
  ]
};
