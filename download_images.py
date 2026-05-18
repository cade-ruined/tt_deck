import re
import os
import subprocess
import sys
import shutil

links = [
    "https://drive.google.com/file/d/14elejTNW9MUlJNtsDISu4Kv0TV45p7IK/view?usp=sharing",
    "https://drive.google.com/file/d/18nCuUBiJLhP9lckwrLoZ6l6z_mMCx2X0/view?usp=sharing",
    "https://drive.google.com/file/d/1Avu1DQmJ1pmMIrYhjysULpB_k9HdW9VT/view?usp=sharing",
    "https://drive.google.com/file/d/1B3uEjlKiowagv04pkmwClmSFv9FqYxuh/view?usp=sharing",
    "https://drive.google.com/file/d/1BzAJzBr3eFUxm_RiiY3YIChIfOynPeyc/view?usp=sharing",
    "https://drive.google.com/file/d/1Hwa2wfJKG9UAYddKGbUkO8o4s5B73Hzh/view?usp=sharing",
    "https://drive.google.com/file/d/1JIat3P62EiqoZ8b2PvT2W2SHMknz8PAt/view?usp=sharing",
    "https://drive.google.com/file/d/1NLXqaJuSHiqHQm74iJvpA92anmpu1Fd6/view?usp=sharing",
    "https://drive.google.com/file/d/1TyumR2ifo_amzvxXNYhK3zyPMJqdz4bf/view?usp=sharing",
    "https://drive.google.com/file/d/1Y3F2OjBuv6Grumbgpw00jXddP9q22GTr/view?usp=sharing",
    "https://drive.google.com/file/d/1YKC5-XN2NCR839eJHQ4YAVJqCoBw4xrD/view?usp=sharing",
    "https://drive.google.com/file/d/1_8JZc2klboLx7Pp2ulrLkAPifX2ydLYe/view?usp=sharing",
    "https://drive.google.com/file/d/1_epinN7DNeAv09N6l9G3awdh8UhoE_sD/view?usp=sharing",
    "https://drive.google.com/file/d/1en_xLJw6QEqdxUcaABvkq_4O6Jb8ujy_/view?usp=sharing",
    "https://drive.google.com/file/d/1rbIadPTaHIIA1YhRr0Q6-dw_vmPr7JxE/view?usp=sharing",
    "https://drive.google.com/file/d/1x1WllsHXuXGCoYSQyzdJktb5pkE9kckD/view?usp=sharing"
]

os.makedirs('public/playbook', exist_ok=True)

import gdown

os.chdir('public/playbook')

for i, link in enumerate(links):
    file_id = re.search(r'/d/([^/]+)', link).group(1)
    print(f"Downloading {file_id}...")
    gdown.download(id=file_id, quiet=False)

print(sorted(os.listdir('.')))
